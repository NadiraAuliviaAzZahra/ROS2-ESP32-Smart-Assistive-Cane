import json
import os
import pty
import time

master_fd, slave_fd = pty.openpty()
serial_path = os.ttyname(slave_fd)

print(f'Port serial virtual: {serial_path}', flush=True)
print('Mengirim data simulasi setiap 2 detik...', flush=True)

test_data = [
    {"distance": 100.0, "water_detected": False},
    {"distance": 40.0, "water_detected": False},
    {"distance": 100.0, "water_detected": True},
    {"distance": 40.0, "water_detected": True},
]

index = 0

try:
    while True:
        message = json.dumps(test_data[index]) + '\n'
        os.write(master_fd, message.encode())
        print(f'Dikirim: {message.strip()}', flush=True)

        index = (index + 1) % len(test_data)
        time.sleep(2)

except KeyboardInterrupt:
    print('\nSimulasi dihentikan.')

finally:
    os.close(master_fd)
    os.close(slave_fd)
