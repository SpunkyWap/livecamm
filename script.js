const video = document.getElementById("camera");
const captureBtn = document.getElementById("capture");
const switchBtn = document.getElementById("switchCamera");
const gallery = document.getElementById("gallery");

let stream;
let recorder;
let chunks = [];
let facingMode = "user"; // front camera

async function startCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }

    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facingMode },
            audio: true
        });

        video.srcObject = stream;

    } catch (err) {
        alert("Camera access failed!");
        console.error(err);
    }
}

startCamera();

switchBtn.addEventListener("click", async () => {

    facingMode =
        facingMode === "user"
        ? "environment"
        : "user";

    await startCamera();

});

captureBtn.addEventListener("click", () => {

    chunks = [];

    recorder = new MediaRecorder(stream);

    recorder.ondataavailable = e => {
        chunks.push(e.data);
    };

    recorder.onstop = () => {

        const blob = new Blob(chunks, {
            type: "video/webm"
        });

        const url = URL.createObjectURL(blob);

        const clip = document.createElement("video");

        clip.src = url;
        clip.controls = true;
        clip.loop = true;

        gallery.prepend(clip);

    };

    recorder.start();

    captureBtn.disabled = true;
    captureBtn.textContent = "⏺";

    setTimeout(() => {

        recorder.stop();

        captureBtn.disabled = false;
        captureBtn.textContent = "⬤";

    }, 3000);

});