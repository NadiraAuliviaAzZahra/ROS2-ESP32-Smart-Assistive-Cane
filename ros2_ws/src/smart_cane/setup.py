from setuptools import find_packages, setup

package_name = 'smart_cane'

setup(
    name=package_name,
    version='0.0.0',
    packages=find_packages(exclude=['test']),
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        ('share/' + package_name + '/launch', [
            'launch/smart_cane_launch.py'
        ]),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='adeyiin',
    maintainer_email='adeyiin@todo.todo',
    description='Smart Assistive Cane ROS 2 Package',
    license='Apache-2.0',
    extras_require={
        'test': ['pytest'],
    },
    entry_points={
        'console_scripts': [
            'dummy_publisher = smart_cane.dummy_publisher:main',
            'safety_processor = smart_cane.safety_processor:main',
            'sensor_publisher = smart_cane.sensor_publisher:main',
            'monitoring_subscriber = smart_cane.monitoring_subscriber:main',
        ],
    },
)
