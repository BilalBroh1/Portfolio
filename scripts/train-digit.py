"""Regenerate src/data/digit.json with numpy, scikit-learn and the
archive from npm pack mnist@1.1.0. This is a small browser demo model.
Run from the repo root: python scripts/train-digit.py path/to/mnist-1.1.0.tgz
"""
import json
import sys
import tarfile

import numpy as np
from sklearn.neural_network import MLPClassifier

images, labels = [], []
with tarfile.open(sys.argv[1]) as archive:
    for digit in range(10):
        raw = archive.extractfile(f'package/src/digits/{digit}.json')
        samples = np.array(json.load(raw)['data']).reshape(-1, 14, 2, 14, 2)
        images.extend(samples.mean(axis=(2, 4)))
        labels.extend([digit] * len(samples))

# Average each 2x2 block and add slight shifts for hand-drawn inputs.
x = np.array(images)
x /= x.max()
variants = [x] + [np.roll(x, shift, axis) for axis in [1, 2] for shift in [-1, 1]]
net = MLPClassifier(hidden_layer_sizes=(64,), random_state=42, max_iter=80,
                    early_stopping=True)
net.fit(np.concatenate(variants).reshape(-1, 196), np.tile(labels, len(variants)))
layers = [np.vstack((weights, bias)).T.round(5).tolist()
          for weights, bias in zip(net.coefs_, net.intercepts_)]
with open('src/data/digit.json', 'w') as output:
    json.dump(layers, output, separators=(',', ':'))
