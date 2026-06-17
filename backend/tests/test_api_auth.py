import requests
import sys

BASE_URL = "http://localhost:3000"

def test_api():
    # 1. Signup
    print("Testing Signup...")
    signup_data = {
        "email": "test@example.com",
        "password": "password123",
        "name": "Test User"
    }
    try:
        # First check if user exists by trying to login
        login_data = {"username": signup_data["email"], "password": signup_data["password"]}
        r = requests.post(f"{BASE_URL}/api/auth/login", data=login_data)
        if r.status_code == 200:
            print("User already exists, skipping signup.")
        else:
            r = requests.post(f"{BASE_URL}/api/auth/signup", json=signup_data)
            print(f"Signup response: {r.status_code}, {r.text}")
            if r.status_code != 200:
                print("Signup failed")
                # sys.exit(1) # Don't exit yet, might be already registered

        # 2. Login
        print("\nTesting Login...")
        login_data = {"username": signup_data["email"], "password": signup_data["password"]}
        r = requests.post(f"{BASE_URL}/api/auth/login", data=login_data)
        print(f"Login response: {r.status_code}, {r.text}")
        if r.status_code != 200:
            print("Login failed")
            sys.exit(1)
        
        token = r.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 3. Get Me
        print("\nTesting Auth Me...")
        r = requests.get(f"{BASE_URL}/api/auth/me", headers=headers)
        print(f"Me response: {r.status_code}, {r.text}")
        if r.status_code != 200:
            print("Get Me failed")
            sys.exit(1)

        # 4. Usage
        print("\nTesting Usage...")
        r = requests.get(f"{BASE_URL}/api/usage", headers=headers)
        print(f"Usage response: {r.status_code}, {r.text}")
        if r.status_code != 200:
            print("Usage failed")
            sys.exit(1)

        print("\nAll auth tests passed!")

    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    test_api()
