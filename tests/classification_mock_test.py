"""Execute original SafetyProcessor callbacks without a ROS2 runtime."""
from pathlib import Path
import importlib.util
import sys
import types

class Msg:
    def __init__(self, data=None): self.data = data
class Node: pass
for name in ('rclpy', 'rclpy.node', 'rclpy.qos', 'std_msgs', 'std_msgs.msg'):
    sys.modules[name] = types.ModuleType(name)
sys.modules['rclpy.node'].Node = Node
sys.modules['rclpy.qos'].qos_profile_sensor_data = None
for name in ('Float32', 'Bool', 'String'):
    setattr(sys.modules['std_msgs.msg'], name, Msg)
path = Path(__file__).resolve().parents[1] / 'ros2_ws/src/smart_cane/smart_cane/safety_processor.py'
spec = importlib.util.spec_from_file_location('actual_processor', path)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
class Publisher:
    def publish(self, msg): self.last = msg.data
cases = [
    ('C01', 150, False, False, 'CLEAR'),
    ('C02', 51, False, False, 'CLEAR'),
    ('C03', 50, False, False, 'OBSTACLE'),
    ('C04', 35, False, False, 'OBSTACLE'),
    ('C05', 80, True, False, 'WATER'),
    ('C06', 50, True, False, 'OBSTACLE_AND_WATER'),
    ('C07', 25, True, False, 'OBSTACLE_AND_WATER'),
    ('C08', float('nan'), False, False, 'UNKNOWN'),
    ('C09', -1, False, False, 'UNKNOWN'),
    ('C10', 100, False, True, 'UNKNOWN'),
    ('C11', 0, False, False, 'UNKNOWN'),
]
passed = 0
for ident, distance, water, stale, expected in cases:
    p = module.SafetyProcessor.__new__(module.SafetyProcessor)
    p.threshold, p.timeout = 50.0, 3.0
    p.distance = p.water_detected = p.last_distance_time = p.last_water_time = None
    p.current_time = lambda: 10.0
    p.danger_pub = Publisher()
    p.distance_callback(Msg(distance)); p.water_callback(Msg(water))
    if stale: p.current_time = lambda: 14.0
    p.process_data()
    actual = p.danger_pub.last
    ok = actual == expected
    passed += ok
    print(f'{ident} | {distance} | {water} | {stale} | {expected} | {actual} | {"PASS" if ok else "FAIL"}')
print(f'{passed}/{len(cases)} sesuai kontrak hardware; kode asli tidak diubah.')
sys.exit(0 if passed == len(cases) else 1)
