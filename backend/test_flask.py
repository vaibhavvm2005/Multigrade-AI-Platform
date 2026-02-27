try:
    from flask import Flask
    print("✓ Flask is installed successfully!")
    print(f"Flask version: {Flask.__version__}")
except ImportError as e:
    print("✗ Flask is NOT installed")
    print(f"Error: {e}")
    print("\nTo install: pip install flask")