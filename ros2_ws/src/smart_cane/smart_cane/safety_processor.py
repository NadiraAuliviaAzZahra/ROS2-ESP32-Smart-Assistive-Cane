import math

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from std_msgs.msg import Float32, Bool, String


class SafetyProcessor(Node):

    def __init__(self):
        super().__init__('safety_processor')

        self.declare_parameter('distance_threshold', 50.0)
        self.declare_parameter('sensor_timeout', 3.0)

        self.threshold = float(
            self.get_parameter('distance_threshold').value
        )
        self.timeout = float(
            self.get_parameter('sensor_timeout').value
        )

        self.distance = None
        self.water_detected = None
        self.last_distance_time = None
        self.last_water_time = None

        self.distance_sub = self.create_subscription(
            Float32,
            '/smart_cane/distance',
            self.distance_callback,
            qos_profile_sensor_data
        )

        self.water_sub = self.create_subscription(
            Bool,
            '/smart_cane/water_detected',
            self.water_callback,
            qos_profile_sensor_data
        )

        self.danger_pub = self.create_publisher(
            String,
            '/smart_cane/danger_level',
            10
        )

        self.timer = self.create_timer(0.5, self.process_data)

        self.get_logger().info(
            f'Safety Processor aktif | Threshold: {self.threshold} cm'
        )

    def current_time(self):
        return self.get_clock().now().nanoseconds / 1e9

    def distance_callback(self, msg):
        if not math.isfinite(msg.data) or msg.data <= 0:
            self.distance = None
            self.last_distance_time = None
            return

        self.distance = float(msg.data)
        self.last_distance_time = self.current_time()

    def water_callback(self, msg):
        self.water_detected = bool(msg.data)
        self.last_water_time = self.current_time()

    def process_data(self):
        now = self.current_time()

        distance_valid = (
            self.distance is not None
            and self.last_distance_time is not None
            and now - self.last_distance_time <= self.timeout
        )

        water_valid = (
            self.water_detected is not None
            and self.last_water_time is not None
            and now - self.last_water_time <= self.timeout
        )

        if not distance_valid or not water_valid:
            status = 'UNKNOWN'
        elif self.distance <= self.threshold and self.water_detected:
            status = 'OBSTACLE_AND_WATER'
        elif self.distance <= self.threshold:
            status = 'OBSTACLE'
        elif self.water_detected:
            status = 'WATER'
        else:
            status = 'CLEAR'

        msg = String()
        msg.data = status
        self.danger_pub.publish(msg)


def main(args=None):
    rclpy.init(args=args)
    node = SafetyProcessor()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
