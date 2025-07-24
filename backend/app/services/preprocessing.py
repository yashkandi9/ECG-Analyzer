# import numpy as np
# import torch

# def preprocess_signal(signal: list | np.ndarray):
#     """
#     Converts list input to proper PyTorch tensor shape: [1, 1, 360]
#     """
#     signal = np.array(signal, dtype=np.float32)

#     if signal.ndim != 1 or signal.shape[0] != 360:
#         raise ValueError("Signal must be a 1D array of length 360")

#     tensor = torch.tensor(signal).unsqueeze(0).unsqueeze(0)  # [1, 1, 360]
#     return tensor
# File: app/services/preprocessing.py

import numpy as np
import pywt
from scipy import stats
from scipy.signal import find_peaks

def denoise(signal, wavelet='sym4', threshold=0.04):
    """Denoise ECG signal using Wavelet Transform."""
    
    coeffs = pywt.wavedec(signal, wavelet, level=pywt.dwt_max_level(len(signal), pywt.Wavelet(wavelet).dec_len))
    for i in range(1, len(coeffs)):
        coeffs[i] = pywt.threshold(coeffs[i], threshold * max(coeffs[i]))
    return pywt.waverec(coeffs, wavelet)

def normalize(signal):
    """Z-score normalization."""
    return stats.zscore(signal)

def extract_beats(signal, window_size=180):
    """
    Detect R-peaks and extract 360-sample segments around them.
    Returns: [num_beats, 1, 360]
    """
    if len(signal) < 2 * window_size:
        return []

    peaks, _ = find_peaks(signal, distance=window_size//2, height=np.mean(signal))  # Simple R-peak detection

    beats = []
    for peak in peaks:
        if peak - window_size >= 0 and peak + window_size < len(signal):
            beat = signal[peak - window_size: peak + window_size]
            beats.append(beat)
    return beats

def preprocess_ecg_signal(raw_signal):
    """
    Full pipeline: denoise -> normalize -> extract beats.
    Input: 1D numpy array ECG signal.
    Output: N x 1 x 360 numpy array
    """
    if not isinstance(raw_signal, np.ndarray):
        raw_signal = np.array(raw_signal, dtype=np.float32)

    denoised = denoise(raw_signal)
    normalized = normalize(denoised)
    beats = extract_beats(normalized)

    # Final shape for inference: [N, 1, 360]
    beats_array = np.array(beats, dtype=np.float32).reshape(-1, 1, 360)
    return beats_array
