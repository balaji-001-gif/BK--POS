from setuptools import setup, find_packages

with open("requirements.txt") as f:
	install_requires = f.read().strip().split("\n")

setup(
	name="restaurant_pos",
	version="0.0.1",
	description="Restaurant POS System",
	author="Antigravity",
	author_email="antigravity@example.com",
	packages=find_packages(),
	zip_safe=False,
	include_package_data=True,
	install_requires=install_requires
)
