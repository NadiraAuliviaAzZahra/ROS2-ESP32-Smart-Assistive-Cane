import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class MonitoringSubscriber(Node):

    def __init__(self):
        super().__init__('monitoring_subscriber')

        self.subscription = self.create_subscription(
            String,
            '/smart_cane/danger_level',
            self.danger_callback,
            10
        )

        self.get_logger().info(
            'Monitoring Subscriber berhasil dijalankan'
        )

    def danger_callback(self, msg):
        self.get_logger().info(
            f'STATUS TONGKAT PINTAR: {msg.data}'
        )


def main(args=None):

    rclpy.init(args=args)

    node = MonitoringSubscriber()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass

    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
