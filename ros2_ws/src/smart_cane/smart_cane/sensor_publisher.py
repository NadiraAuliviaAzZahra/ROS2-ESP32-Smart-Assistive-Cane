import json
import math

import serial
import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32, Bool


class SensorPublisher(Node):

    def __init__(self):
        super().__init__('sensor_publisher')

        # Parameter port dan baud rate harus sesuai dengan perangkat ESP32.
        self.declare_parameter('serial_port', '/dev/ttyUSB0')
        self.declare_parameter('baud_rate', 115200)

        self.serial_port = self.get_parameter('serial_port').value
        self.baud_rate = self.get_parameter('baud_rate').value

        self.distance_pub = self.create_publisher(
            Float32, '/smart_cane/distance', 10
        )
        self.water_pub = self.create_publisher(
            Bool, '/smart_cane/water_detected', 10
        )

        self.serial_connection = None
        self.last_connect_attempt = 0.0

        # Timer membaca serial setiap 0,1 detik; publish jika data valid.
        self.timer = self.create_timer(0.1, self.read_serial)
        self.get_logger().info('Sensor Publisher siap.')

    def connect_serial(self):
        now = self.get_clock().now().nanoseconds / 1e9

        if now - self.last_connect_attempt < 2.0:
            return

        self.last_connect_attempt = now

        try:
            self.serial_connection = serial.Serial(
                self.serial_port,
                self.baud_rate,
                timeout=0.1
            )
            self.get_logger().info(
                f'Terhubung ke port {self.serial_port}'
            )
        except (serial.SerialException, OSError) as error:
            self.serial_connection = None
            self.get_logger().warning(
                f'Menunggu koneksi serial: {error}'
            )

    def read_serial(self):
        if self.serial_connection is None:
            self.connect_serial()
            return

        try:
            raw_data = self.serial_connection.readline()

            if not raw_data:
                return

            # Ubah satu baris JSON dari ESP32 menjadi data Python.
            data = json.loads(raw_data.decode('utf-8'))

            distance_raw = data['distance']
            water = data['water_detected']

            if (
                isinstance(distance_raw, bool)
                or not isinstance(distance_raw, (int, float))
            ):
                raise ValueError('Format jarak tidak valid')

            distance = float(distance_raw)

            if not math.isfinite(distance) or distance < 0:
                raise ValueError('Nilai jarak tidak valid')

            if not isinstance(water, bool):
                raise ValueError('Format status air harus boolean')

            # Float32 dan Bool menggunakan field data, tanpa header timestamp.
            distance_msg = Float32()
            distance_msg.data = distance

            water_msg = Bool()
            water_msg.data = water

            self.distance_pub.publish(distance_msg)
            self.water_pub.publish(water_msg)

            self.get_logger().info(
                f'Jarak: {distance} cm | Air: {water}'
            )

        except (
            ValueError,
            KeyError,
            UnicodeDecodeError,
            json.JSONDecodeError
        ) as error:
            self.get_logger().warning(
                f'Data serial tidak valid: {error}'
            )

        except (serial.SerialException, OSError) as error:
            self.get_logger().error(
                f'Koneksi serial terputus: {error}'
            )
            self.serial_connection = None

    def destroy_node(self):
        if self.serial_connection is not None:
            self.serial_connection.close()
        super().destroy_node()


def main(args=None):
    rclpy.init(args=args)
    node = SensorPublisher()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
