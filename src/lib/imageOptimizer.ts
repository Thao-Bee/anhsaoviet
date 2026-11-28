const MAX_DIMENSION = 1080;
const MAX_DATA_URL_LENGTH = 260000;

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode selected image file.'));
    img.src = src;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Invalid image file stream.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function optimizeImageFile(file: File): Promise<{
  dataUrl: string;
  approxKb: number;
}> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImageElement(rawDataUrl);

  const scale = Math.min(
    1,
    MAX_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
  );
  let targetW = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
  let targetH = Math.max(1, Math.round((img.naturalHeight || 600) * scale));

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ xử lý ảnh.');
  }

  const qualities = [0.82, 0.72, 0.62, 0.5];
  let bestOutput = '';

  for (let pass = 0; pass < 2; pass++) {
    canvas.width = targetW;
    canvas.height = targetH;
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    for (const quality of qualities) {
      const webp = canvas.toDataURL('image/webp', quality);
      const candidate = webp.startsWith('data:image/webp')
        ? webp
        : canvas.toDataURL('image/jpeg', quality);
      bestOutput = candidate;
      if (candidate.length <= MAX_DATA_URL_LENGTH) {
        return {
          dataUrl: candidate,
          approxKb: Math.max(1, Math.round((candidate.length * 0.75) / 1024)),
        };
      }
    }

    targetW = Math.max(320, Math.round(targetW * 0.72));
    targetH = Math.max(240, Math.round(targetH * 0.72));
  }

  if (bestOutput.length > 340000) {
    throw new Error('Ảnh quá nặng sau khi nén. Vui lòng chọn ảnh có dung lượng nhỏ hơn.');
  }

  return {
    dataUrl: bestOutput,
    approxKb: Math.max(1, Math.round((bestOutput.length * 0.75) / 1024)),
  };
}
