from api.app import create_app

app = create_app()

if __name__ == "__main__":
    import uvicorn
    # Bind to 0.0.0.0 and port 3000 as per instructions
    uvicorn.run(app, host="0.0.0.0", port=3000)
