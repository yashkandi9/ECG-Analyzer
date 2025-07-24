import torch

def load_model(model_path: str = "app/models/heartbeat_model_ts.pt"):
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Directly load the TorchScript model
    model = torch.jit.load(model_path, map_location=device)
    model.eval()

    return model, device
