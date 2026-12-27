from launch import LaunchDescription
from launch_ros.actions import Node


def generate_launch_description():

    return LaunchDescription([

        Node(
            package='smart_cane',
            executable='sensor_publisher',
            name='sensor_publisher',
            output='screen',
            parameters=[{
                'serial_port': '/dev/ttyUSB0',
                'baud_rate': 115200
            }]
        ),

        Node(
            package='smart_cane',
            executable='safety_processor',
            name='safety_processor',
            output='screen',
            parameters=[{
                'distance_threshold': 50.0,
                'sensor_timeout': 3.0
            }]
        ),

        Node(
            package='smart_cane',
            executable='monitoring_subscriber',
            name='monitoring_subscriber',
            output='screen'
        ),

        Node(
            package='rosbridge_server',
            executable='rosbridge_websocket',
            name='rosbridge_websocket',
            output='screen',
            parameters=[{
                'port': 9090
            }]
        )

    ])
