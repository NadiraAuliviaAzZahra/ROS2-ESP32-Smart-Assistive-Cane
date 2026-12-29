
import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32, Bool


class DummyPublisher(Node):

    def __init__(self):
        super().__init__('dummy_publisher')

        # Tipe pesan dan nama topic harus sesuai dengan subscription penerima.
        self.distance_pub = self.create_publisher(
            Float32,
            '/smart_cane/distance',
            10
        )

        self.water_pub = self.create_publisher(
            Bool,
            '/smart_cane/water_detected',
            10
        )

        # Data simulasi: (jarak dalam cm, status air)
        self.test_data = [
            (100.0, False),
            (40.0, False),
            (100.0, True),
            (40.0, True)
        ]

        self.index = 0

        # Timer memanggil publish_data setiap 2 detik.
        self.timer = self.create_timer(
            2.0,
            self.publish_data
        )

        self.get_logger().info(
            'Dummy Publisher berhasil dijalankan'
        )

    def publish_data(self):

        distance, water = self.test_data[self.index]

        # Masukkan nilai ke message ROS2 sebelum dikirim melalui topic.
        distance_msg = Float32()
        distance_msg.data = float(distance)

        water_msg = Bool()
        water_msg.data = bool(water)

        self.distance_pub.publish(distance_msg)
        self.water_pub.publish(water_msg)

        # Logger menampilkan informasi ke terminal untuk debugging.
        self.get_logger().info(
            f'Jarak: {distance} cm | Air terdeteksi: {water}'
        )

        self.index = (
            self.index + 1
        ) % len(self.test_data)


def main(args=None):

    rclpy.init(args=args)

    node = DummyPublisher()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass

    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
