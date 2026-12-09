console.log("JavaScript berhasil terhubung!");

//

const mainImage = document.querySelector(".main-image");
const previousButton = document.querySelector(".previous-button");
const nextButton = document.querySelector(".next-button");
const imageIndicator = document.querySelector(".image-indicator");

let photos = [];
let currentIndex = 0;

function showPhoto() {
  if (!mainImage || photos.length === 0) {
    return;
  }

  mainImage.src = photos[currentIndex];
  updateIndicator();
}

function nextPhoto() {
  if (currentIndex < photos.length - 1) {
    currentIndex++;
    showPhoto();
  }
}

function previousPhoto() {
  if (currentIndex > 0) {
    currentIndex--;
    showPhoto();
  }
}

function updateIndicator() {
  if (!imageIndicator) {
    return;
  }

  imageIndicator.innerHTML = "";

  photos.forEach(function (photo, index) {
    const indicator = document.createElement("span");

    if (index === currentIndex) {
      indicator.classList.add("active");
    }

    imageIndicator.appendChild(indicator);
  });
}

function enableSlideshow() {
  nextButton.addEventListener("click", nextPhoto);
  previousButton.addEventListener("click", previousPhoto);
}

function disableSlideshow() {
  nextButton.removeEventListener("click", nextPhoto);
  previousButton.removeEventListener("click", previousPhoto);
}

//

const createButton = document.getElementById("createButton");
const uploadDialog = document.querySelector("#uploadDialog");
const closeDialog = document.getElementById("closeDialog");

if (createButton && uploadDialog) {
  createButton.addEventListener("click", function (event) {
    event.preventDefault();
    uploadDialog.showModal();
  });
}

if (closeDialog && uploadDialog) {
  closeDialog.addEventListener("click", function () {
    uploadDialog.close();
  });
}

const mobileCreateButton = document.querySelector(".mobile-create-button");

if (mobileCreateButton && uploadDialog) {
  mobileCreateButton.addEventListener("click", function (event) {
    event.preventDefault();
    uploadDialog.showModal();
  });
}

//

const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const imageContainer = document.querySelector(".preview-image-container");
const uploadInitial = document.getElementById("uploadInitial");

const captionImageContainer = document.getElementById("captionImageContainer");

const uploadModal = document.getElementById("uploadModal");
const nextStep = document.getElementById("nextStep");
const backStep = document.getElementById("backStep");

let uploadedPhotos = [];
let currentUploadIndex = 0;

//

if (photoInput && photoPreview && imageContainer && uploadInitial) {
  photoInput.addEventListener("change", function () {
    const selectedFiles = Array.from(photoInput.files);

    if (selectedFiles.length === 0) {
      return;
    }

    const invalidFile = selectedFiles.some(function (file) {
      return file.size >= 500 * 1024;
    });

    if (invalidFile) {
      showNotification("Semua foto harus berukuran kurang dari 500 KB");
      photoInput.value = "";
      return;
    }

    imageContainer.innerHTML = "";

    if (captionImageContainer) {
      captionImageContainer.innerHTML = "";
    }

    uploadedPhotos = [];
    currentUploadIndex = 0;

    const readers = selectedFiles.map(function (file) {
      return new Promise(function (resolve, reject) {
        const reader = new FileReader();

        reader.addEventListener("load", function () {
          resolve({
            name: file.name,
            result: reader.result,
          });
        });

        reader.addEventListener("error", function () {
          reject(new Error("Gagal membaca foto"));
        });

        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers)
      .then(function (results) {
        uploadedPhotos = results;

        uploadedPhotos.forEach(function (photo) {
          const cropImage = document.createElement("img");

          cropImage.src = photo.result;
          cropImage.alt = photo.name;

          imageContainer.appendChild(cropImage);

          if (captionImageContainer) {
            const captionImage = document.createElement("img");

            captionImage.src = photo.result;
            captionImage.alt = photo.name;

            captionImageContainer.appendChild(captionImage);
          }
        });

        uploadInitial.style.display = "none";
        photoPreview.classList.add("active");
        uploadModal.classList.add("has-photo");

        showUploadPhoto();
      })
      .catch(function () {
        showNotification("Gagal membaca salah satu foto");

        photoInput.value = "";
        uploadedPhotos = [];
        imageContainer.innerHTML = "";

        if (captionImageContainer) {
          captionImageContainer.innerHTML = "";
        }
      });
  });
}

//

function showUploadPhoto() {
  if (!imageContainer) {
    return;
  }

  const uploadImages = imageContainer.querySelectorAll("img");

  uploadImages.forEach(function (image, index) {
    image.style.display = index === currentUploadIndex ? "block" : "none";
  });

  if (captionImageContainer) {
    const captionImages = captionImageContainer.querySelectorAll("img");

    captionImages.forEach(function (image, index) {
      image.style.display = index === currentUploadIndex ? "block" : "none";
    });
  }

  const uploadPrevious = photoPreview
    ? photoPreview.querySelector(".preview-previous")
    : null;

  const uploadNext = photoPreview
    ? photoPreview.querySelector(".preview-next")
    : null;

  const captionPrevious = document.querySelector(".caption-previous");
  const captionNext = document.querySelector(".caption-next");

  const hasMultiplePhotos = uploadedPhotos.length > 1;

  if (uploadPrevious && uploadNext) {
    uploadPrevious.style.display = hasMultiplePhotos ? "flex" : "none";
    uploadNext.style.display = hasMultiplePhotos ? "flex" : "none";
  }

  if (captionPrevious && captionNext) {
    captionPrevious.style.display = hasMultiplePhotos ? "flex" : "none";
    captionNext.style.display = hasMultiplePhotos ? "flex" : "none";
  }
}

//

function nextUploadPhoto() {
  if (currentUploadIndex < uploadedPhotos.length - 1) {
    currentUploadIndex++;
    showUploadPhoto();
  }
}

function previousUploadPhoto() {
  if (currentUploadIndex > 0) {
    currentUploadIndex--;
    showUploadPhoto();
  }
}

const uploadPrevious = photoPreview
  ? photoPreview.querySelector(".preview-previous")
  : null;

const uploadNext = photoPreview
  ? photoPreview.querySelector(".preview-next")
  : null;

const captionPrevious = document.querySelector(".caption-previous");
const captionNext = document.querySelector(".caption-next");

if (uploadPrevious && uploadNext) {
  uploadPrevious.addEventListener("click", previousUploadPhoto);
  uploadNext.addEventListener("click", nextUploadPhoto);
}

if (captionPrevious && captionNext) {
  captionPrevious.addEventListener("click", previousUploadPhoto);
  captionNext.addEventListener("click", nextUploadPhoto);
}

//

if (nextStep && uploadModal) {
  nextStep.addEventListener("click", function () {
    if (uploadedPhotos.length === 0) {
      showNotification("Pilih foto terlebih dahulu");
      return;
    }

    uploadModal.classList.add("show-caption");
    showUploadPhoto();
  });
}

//

if (backStep && uploadModal) {
  backStep.addEventListener("click", function () {
    uploadModal.classList.remove("show-caption");
    showUploadPhoto();
  });
}

//

const captionInput = document.getElementById("captionInput");
const captionCounter = document.getElementById("captionCounter");

if (captionInput && captionCounter) {
  captionInput.addEventListener("input", function () {
    const totalCharacters = captionInput.value.length;

    captionCounter.textContent = totalCharacters + "/500";
  });
}

//

const shareButton = document.getElementById("shareButton");

if (shareButton && captionInput) {
  shareButton.addEventListener("click", function () {
    const caption = captionInput.value.trim();

    if (uploadedPhotos.length === 0) {
      showNotification("Pilih foto terlebih dahulu");
      return;
    }

    if (caption === "") {
      showNotification("Caption tidak boleh kosong");
      return;
    }

    if (caption.length < 10) {
      showNotification("Caption minimal 10 karakter");
      return;
    }

    const urlPattern = /(https?:\/\/|www\.)\S+/i;

    if (urlPattern.test(caption)) {
      showNotification("Caption tidak boleh mengandung URL");
      return;
    }

    const post = {
      id: Date.now(),
      caption: caption,
      photos: uploadedPhotos,
      createdAt: new Date().toISOString(),
    };

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.push(post);

    localStorage.setItem("posts", JSON.stringify(posts));

    captionInput.value = "";
    captionCounter.textContent = "0/500";

    photoInput.value = "";
    uploadedPhotos = [];
    currentUploadIndex = 0;

    imageContainer.innerHTML = "";

    if (captionImageContainer) {
      captionImageContainer.innerHTML = "";
    }

    photoPreview.classList.remove("active");
    uploadInitial.style.display = "flex";

    uploadModal.classList.remove("has-photo");
    uploadModal.classList.remove("show-caption");

    uploadDialog.close();

    showSuccessNotification("Postingan berhasil dibagikan!");

    if (typeof renderPosts === "function") {
      renderPosts();
    }

    console.log("Postingan berhasil disimpan!");
  });
}

function getPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  console.log("Data postingan:", posts);

  return posts;
}

getPosts();

//

//

const postGrid = document.getElementById("postGrid");

function renderPosts() {
  if (!postGrid) {
    return;
  }

  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  postGrid.innerHTML = "";

  posts.forEach(function (post) {
    const postItem = document.createElement("article");
    postItem.classList.add("post-item");

    const postLink = document.createElement("a");
    postLink.href = "post-detail.html?id=" + post.id;

    const postImage = document.createElement("img");
    postImage.src = post.photos[0].result;
    postImage.alt = post.caption;

    postLink.appendChild(postImage);
    postItem.appendChild(postLink);
    postGrid.appendChild(postItem);
  });
}

renderPosts();

//
const postParams = new URLSearchParams(window.location.search);
const selectedPostId = postParams.get("id");

const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];

const selectedPost = savedPosts.find(function (post) {
  return String(post.id) === selectedPostId;
});

if (selectedPost && mainImage) {
  photos = selectedPost.photos.map(function (photo) {
    return photo.result;
  });

  currentIndex = 0;

  showPhoto();

  if (photos.length > 1) {
    enableSlideshow();
  } else {
    disableSlideshow();
  }

  const postCaption = document.getElementById("postCaption");
  const postDate = document.getElementById("postDate");

  if (postCaption) {
    postCaption.textContent = selectedPost.caption;
  }

  if (postDate) {
    postDate.textContent = new Date(selectedPost.createdAt).toLocaleDateString(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      },
    );
  }
}

//

const notification = document.getElementById("notification");
const successNotification = document.getElementById("successNotification");

function showNotification(message) {
  const alert = document.createElement("div");
  alert.textContent = message;
  notification.appendChild(alert);

  setTimeout(function () {
    alert.remove();
  }, 3000);
}

function showSuccessNotification(message) {
  const alert = document.createElement("div");
  alert.textContent = message;
  successNotification.appendChild(alert);

  setTimeout(function () {
    alert.remove();
  }, 3000);
}

//

const dropArea = uploadInitial.closest(".crop-content");

dropArea.addEventListener("dragover", function (e) {
  e.preventDefault();
});

dropArea.addEventListener("drop", function (e) {
  e.preventDefault();

  photoInput.files = e.dataTransfer.files;
  photoInput.dispatchEvent(new Event("change"));
});

//

uploadDialog.addEventListener("close", function () {
  photoInput.value = "";
  uploadedPhotos = [];
  currentUploadIndex = 0;
  imageContainer.innerHTML = "";
  photoPreview.classList.remove("active");
  uploadInitial.style.display = "flex";
  captionInput.value = "";
});

//
const userAgent = navigator.userAgent;

const isAndroid = /Android/i.test(userAgent);
const isIOS = /iPhone|iPad|iPod/i.test(userAgent);

if (isAndroid) {
  console.log("Perangkat Android");
} else if (isIOS) {
  console.log("Perangkat iOS");
} else {
  console.log("Perangkat lainnya");
}

//

if (isAndroid || isIOS) {
  document.querySelector(".mobile-upload").style.display = "none";

  document
    .querySelector(".mobile-navigation")
    .insertAdjacentHTML(
      "afterend",
      '<p class="app-warning">Gunakan aplikasi untuk membuat postingan.</p>',
    );
}
