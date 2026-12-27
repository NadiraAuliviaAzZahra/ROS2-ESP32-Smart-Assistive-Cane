import rclpy
import time
from rclpy.node import Node
from std_msgs.msg import Float32, Bool

rclpy.init()
node = Node('keyboard_publisher')
distance_pub = node.create_publisher(Float32, '/smart_cane/distance', 10)
water_pub = node.create_publisher(Bool, '/smart_cane/water_detected', 10)

while True:
    value = input("Masukkan jarak dan air (0/1), atau q: ")
    if value.strip() == 'q':
        break
    try:
        d, w = value.split()
        distance = Float32(data=float(d))
        water = Bool(data=bool(int(w)))
        for _ in range(15):
            distance_pub.publish(distance)
            water_pub.publish(water)
            time.sleep(0.1)
        print("Data terkirim:", d, w)
    except ValueError:
        print("Format salah")

node.destroy_node()
rclpy.shutdown()
