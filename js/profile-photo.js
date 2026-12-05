(() => {
    "use strict";

    const PHOTO_KEY = "myDigitalSpace.profilePhoto.v1";

    function applyPhoto() {
        const photo = localStorage.getItem(PHOTO_KEY);
        if (!photo) return;

        ["miniAvatar", "previewAvatar"].forEach(id => {
            const avatar = document.getElementById(id);
            if (!avatar) return;

            let img = avatar.querySelector("img");

            if (!img) {
                avatar.textContent = "";

                img = document.createElement("img");
                img.alt = "Profile photo";

                img.style.width = "100%";
                img.style.height = "100%";
                img.style.objectFit = "cover";
                img.style.borderRadius = "50%";
                img.style.display = "block";

                avatar.appendChild(img);
            }

            if (img.src !== photo) {
                img.src = photo;
            }
        });
    }

    function setupPhotoUpload() {
        const input = document.getElementById("profilePhotoInput");

        if (input) {
            input.addEventListener("change", () => {
                const file = input.files && input.files[0];
                if (!file) return;

                if (!file.type.startsWith("image/")) {
                    alert("Please select an image.");
                    input.value = "";
                    return;
                }

                if (file.size > 1024 * 1024) {
                    alert("Please choose a photo smaller than 1 MB.");
                    input.value = "";
                    return;
                }

                const reader = new FileReader();

                reader.onload = () => {
                    try {
                        localStorage.setItem(PHOTO_KEY, reader.result);
                        applyPhoto();
                        alert("Profile photo saved!");
                    } catch (error) {
                        alert("The photo could not be saved. Please try a smaller image.");
                    }
                };

                reader.readAsDataURL(file);
            });
        }

        applyPhoto();

        document.addEventListener("click", event => {
            if (event.target.closest("#settingsBtn")) {
                setTimeout(applyPhoto, 100);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupPhotoUpload);
    } else {
        setupPhotoUpload();
    }
})();
