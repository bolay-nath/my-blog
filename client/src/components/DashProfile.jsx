import {
  Alert,
  Button,
  Modal,
  ModalBody,
  TextInput,
  Label,
} from "flowbite-react";
import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../firebase";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  updateStart,
  updateSuccess,
  updateFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
  signoutSuccess,
} from "../redux/user/userSlice";
import {
  HiOutlineExclamationCircle,
  HiOutlinePhotograph,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import { FaTrash, FaSignOutAlt, FaPlus } from "react-icons/fa";

export default function DashProfile() {
  const { currentUser, error, loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [imageFile, setImageFile] = useState(null);
  const [imageFileUrl, setImageFileUrl] = useState(null);
  const [imageFileUploadProgress, setImageFileUploadProgress] = useState(null);
  const [imageFileUploadError, setImageFileUploadError] = useState(null);
  const [imageFileUploading, setImageFileUploading] = useState(false);

  const [updateUserSuccess, setUpdateUserSuccess] = useState(null);
  const [updateUserError, setUpdateUserError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});

  const filePickerRef = useRef();

  // ----------------------------
  // IMAGE CHANGE
  // ----------------------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImageFileUrl(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (imageFile) {
      uploadImage();
    }
  }, [imageFile]);

  // ----------------------------
  // UPLOAD IMAGE
  // ----------------------------
  const uploadImage = async () => {
    setImageFileUploading(true);
    setImageFileUploadError(null);

    const storage = getStorage(app);
    const fileName = new Date().getTime() + imageFile.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, imageFile);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setImageFileUploadProgress(progress.toFixed(0));
      },
      (error) => {
        setImageFileUploadError(
          "Could not upload image (File must be less than 2MB)",
        );
        setImageFileUploadProgress(null);
        setImageFile(null);
        setImageFileUrl(null);
        setImageFileUploading(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setImageFileUrl(downloadURL);
          setFormData({ ...formData, profilePicture: downloadURL });
          setImageFileUploading(false);
        });
      },
    );
  };

  // ----------------------------
  // HANDLE CHANGE
  // ----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // ----------------------------
  // SUBMIT
  // ----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateUserError(null);
    setUpdateUserSuccess(null);

    if (Object.keys(formData).length === 0) {
      setUpdateUserError("No changes made");
      return;
    }

    if (imageFileUploading) {
      setUpdateUserError("Please wait for image to upload");
      return;
    }

    try {
      dispatch(updateStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        dispatch(updateFailure(data.message));
        setUpdateUserError(data.message);
      } else {
        dispatch(updateSuccess(data));
        setUpdateUserSuccess("Profile updated successfully");
      }
    } catch (error) {
      dispatch(updateFailure(error.message));
      setUpdateUserError(error.message);
    }
  };

  // ----------------------------
  // DELETE USER
  // ----------------------------
  const handleDeleteUser = async () => {
    setShowModal(false);
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) {
        dispatch(deleteUserFailure(data.message));
      } else {
        dispatch(deleteUserSuccess(data));
      }
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  // ----------------------------
  // SIGN OUT
  // ----------------------------
  const handleSignout = async () => {
    try {
      const res = await fetch("/api/user/signout", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        console.log(data.message);
      } else {
        dispatch(signoutSuccess());
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 w-full">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
          <p className="text-indigo-100 text-sm mt-1">
            Manage your account information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={filePickerRef}
              hidden
            />

            <div
              className="relative w-32 h-32 cursor-pointer group"
              onClick={() => filePickerRef.current.click()}
            >
              {imageFileUploadProgress && (
                <div className="absolute inset-0 z-10">
                  <CircularProgressbar
                    value={imageFileUploadProgress || 0}
                    text={`${imageFileUploadProgress}%`}
                    strokeWidth={4}
                    styles={{
                      root: { width: "100%", height: "100%" },
                      path: { stroke: "#818cf8" },
                      text: { fill: "#fff", fontSize: "16px" },
                    }}
                  />
                </div>
              )}

              <img
                src={imageFileUrl || currentUser.profilePicture}
                alt="profile"
                className={`w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-lg transition-transform duration-300 group-hover:scale-105 ${
                  imageFileUploadProgress && imageFileUploadProgress < 100
                    ? "opacity-60"
                    : ""
                }`}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <HiOutlinePhotograph className="text-white w-8 h-8" />
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              Click to upload new photo
            </p>

            {imageFileUploadError && (
              <Alert color="failure" className="mt-2">
                {imageFileUploadError}
              </Alert>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid gap-4">
            <div>
              <Label
                htmlFor="username"
                value="Username"
                className="mb-2 block"
              />
              <TextInput
                id="username"
                type="text"
                placeholder="Username"
                defaultValue={currentUser.username}
                onChange={handleChange}
                className="mb-1"
              />
            </div>

            <div>
              <Label htmlFor="email" value="Email" className="mb-2 block" />
              <TextInput
                id="email"
                type="email"
                placeholder="Email"
                defaultValue={currentUser.email}
                onChange={handleChange}
                className="mb-1"
              />
            </div>

            <div>
              <Label
                htmlFor="password"
                value="New Password"
                className="mb-2 block"
              />
              <TextInput
                id="password"
                type="password"
                placeholder="New password"
                onChange={handleChange}
                className="mb-1"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave blank to keep current password
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mt-2">
            <Button
              type="submit"
              gradientDuoTone="purpleToBlue"
              disabled={loading || imageFileUploading}
              className="w-full"
            >
              {loading ? "Updating..." : "Save Changes"}
            </Button>

            {currentUser.isAdmin && (
              <Link to="/create-post">
                <Button
                  type="button"
                  gradientDuoTone="purpleToPink"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <FaPlus />
                  Create a Post
                </Button>
              </Link>
            )}
          </div>
        </form>

        {/* Footer Actions */}
        <div className="px-6 pb-6 flex flex-col sm:flex-row justify-between gap-4 border-t border-gray-200 dark:border-gray-800 pt-4">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 text-red-500 hover:text-red-600 transition text-sm font-medium"
          >
            <FaTrash /> Delete Account
          </button>

          <button
            onClick={handleSignout}
            className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition text-sm font-medium"
          >
            <FaSignOutAlt /> Sign Out
          </button>
        </div>
      </div>

      {/* Alert Messages */}
      <div className="mt-4 space-y-2">
        {updateUserSuccess && (
          <Alert color="success">{updateUserSuccess}</Alert>
        )}
        {updateUserError && <Alert color="failure">{updateUserError}</Alert>}
        {error && <Alert color="failure">{error}</Alert>}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        popup
        size="md"
      >
        <Modal.Header />
        <Modal.Body>
          <div className="text-center p-4">
            <HiOutlineExclamationCircle className="h-14 w-14 text-red-500 mb-4 mx-auto" />
            <h3 className="mb-4 text-lg text-gray-500 dark:text-gray-400 font-medium">
              Are you sure you want to delete your account?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              This action cannot be undone. All your data will be lost.
            </p>
            <div className="flex justify-center gap-4">
              <Button color="failure" onClick={handleDeleteUser}>
                Yes, I'm sure
              </Button>
              <Button color="gray" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}
