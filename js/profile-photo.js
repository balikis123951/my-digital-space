(() => {
    const PHOTO_KEY = "myDigitalSpace.profilePhoto.v1";

    function applyProfilePhoto() {
        const photo = localStorage.getItem(PHOTO_KEY);

        if (!photo) return;

        const avatarIds = ["miniAvatar", "previewAvatar"];

        avatarIds.forEach((id) => {
            const avatar = document.getElementById(id);

            if (!avatar) return;

            if (avatar.tagName === "IMG") {
                avatar.src = photo;
                avatar.style.objectFit = "cover";
                return;
            }

            avatar.innerHTML = "";

            const img = document.createElement("img");
            img.src = photo;
            img.alt = "Profile photo";
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.objectFit = "cover";
            img.style.borderRadius = "50%";

            avatar.appendChild(img);
        });
    }

    function watchForChanges() {
        applyProfilePhoto();

        const observer = new MutationObserver(applyProfilePhoto);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", watchForChanges);
    } else {
        watchForChanges();
    }
})();
