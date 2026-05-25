import { Alert, Button, FileInput, Select, TextInput, Label } from 'flowbite-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { app } from '../firebase';
import { useState } from 'react';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePhotograph, HiOutlineCloudUpload } from 'react-icons/hi';

export default function CreatePost() {
  const [file, setFile] = useState(null);
  const [imageUploadProgress, setImageUploadProgress] = useState(null);
  const [imageUploadError, setImageUploadError] = useState(null);
  const [formData, setFormData] = useState({});
  const [publishError, setPublishError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  // ----------------------------
  // CATEGORIES
  // ----------------------------
  const categories = [
    { id: 'uncategorized', label: 'Select a category' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'reactjs', label: 'React.js' },
    { id: 'nextjs', label: 'Next.js' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'nodejs', label: 'Node.js' },
    { id: 'css', label: 'CSS / Tailwind' },
    { id: 'database', label: 'Database' },
    { id: 'devops', label: 'DevOps' },
    { id: 'career', label: 'Career' },
  ];

  // ----------------------------
  // UPLOAD IMAGE
  // ----------------------------
  const handleUpdloadImage = async () => {
    try {
      if (!file) {
        setImageUploadError('Please select an image');
        return;
      }
      setImageUploadError(null);
      const storage = getStorage(app);
      const fileName = new Date().getTime() + '-' + file.name;
      const storageRef = ref(storage, fileName);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setImageUploadProgress(progress.toFixed(0));
        },
        (error) => {
          setImageUploadError('Image upload failed');
          setImageUploadProgress(null);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            setImageUploadProgress(null);
            setImageUploadError(null);
            setFormData({ ...formData, image: downloadURL });
          });
        }
      );
    } catch (error) {
      setImageUploadError('Image upload failed');
      setImageUploadProgress(null);
      console.log(error);
    }
  };

  // ----------------------------
  // HANDLE CHANGE
  // ----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleQuillChange = (value) => {
    setFormData({ ...formData, content: value });
  };

  // ----------------------------
  // SUBMIT
  // ----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setPublishError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/post/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        setPublishError(data.message);
        setIsSubmitting(false);
        return;
      }

      if (res.ok) {
        setPublishError(null);
        navigate(`/post/${data.slug}`);
      }
    } catch (error) {
      setPublishError('Something went wrong');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 min-h-screen">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Create New Post</h1>
          <p className="text-indigo-100 text-sm mt-1">Share your knowledge with the world</p>
        </div>

        <form className="p-6 flex flex-col gap-6" onSubmit={handleSubmit}>
          
          {/* Title & Category */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="title" value="Post Title" className="mb-2 block" />
              <TextInput
                type="text"
                id="title"
                placeholder="Enter an engaging title"
                required
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="category" value="Category" className="mb-2 block" />
              <Select
                id="category"
                onChange={handleChange}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <Label value="Cover Image" className="mb-2 block" />
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-6">
              <div className="flex flex-col items-center">
                {!formData.image ? (
                  <>
                    <FileInput
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="file-upload"
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex flex-col items-center cursor-pointer"
                    >
                      <HiOutlinePhotograph className="w-12 h-12 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Click to upload an image
                      </span>
                      <span className="text-xs text-gray-400 mt-1">
                        PNG, JPG, GIF up to 2MB
                      </span>
                    </label>
                  </>
                ) : (
                  <div className="relative w-full rounded-xl overflow-hidden">
                    <img
                      src={formData.image}
                      alt="upload"
                      className="w-full h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, image: null });
                        setFile(null);
                      }}
                      className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                {file && !formData.image && (
                  <Button
                    type="button"
                    gradientDuoTone="purpleToBlue"
                    size="sm"
                    outline
                    className="mt-4"
                    onClick={handleUpdloadImage}
                    disabled={imageUploadProgress}
                  >
                    {imageUploadProgress ? (
                      <div className="w-20 h-20 flex items-center justify-center">
                        <CircularProgressbar
                          value={imageUploadProgress}
                          text={`${imageUploadProgress}%`}
                          strokeWidth={6}
                          styles={{
                            root: { width: '100%', height: '100%' },
                            path: { stroke: '#818cf8' },
                            text: { fill: '#fff', fontSize: '20px' },
                          }}
                        />
                      </div>
                    ) : (
                      <span className="flex items-center gap-2">
                        <HiOutlineCloudUpload className="w-4 h-4" />
                        Upload Image
                      </span>
                    )}
                  </Button>
                )}
              </div>
            </div>
            
            {imageUploadError && (
              <Alert color="failure" className="mt-2">{imageUploadError}</Alert>
            )}
          </div>

          {/* Content Editor */}
          <div>
            <Label value="Post Content" className="mb-2 block" />
            <div className="bg-white dark:bg-gray-800 rounded-xl">
              <ReactQuill
                theme="snow"
                placeholder="Write your amazing content here..."
                className="h-72 mb-12"
                onChange={handleQuillChange}
              />
            </div>
          </div>

          {/* Error Message */}
          {publishError && (
            <Alert color="failure">{publishError}</Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            gradientDuoTone="purpleToPink"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Publishing...' : 'Publish Post'}
          </Button>
        </form>
      </div>
    </div>
  );
}