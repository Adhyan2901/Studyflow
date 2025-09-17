import React, { useState, useRef } from 'react';
import { Upload, File, Folder, Search, Grid, List, Filter, Download, Trash2, Star, FileText, Image, FileVideo } from 'lucide-react';

const FileManager = ({ searchQuery }) => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [filter, setFilter] = useState('all');
  const [files, setFiles] = useState([
    {
      id: 1,
      name: 'Machine Learning Notes.pdf',
      type: 'pdf',
      size: '2.4 MB',
      subject: 'Computer Science',
      uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      starred: true,
      tags: ['AI', 'ML', 'Notes']
    },
    {
      id: 2,
      name: 'Lab Data Analysis.xlsx',
      type: 'excel',
      size: '890 KB',
      subject: 'Chemistry',
      uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      starred: false,
      tags: ['Lab', 'Data', 'Analysis']
    },
    {
      id: 3,
      name: 'Project Presentation.pptx',
      type: 'powerpoint',
      size: '5.2 MB',
      subject: 'Business',
      uploadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      starred: false,
      tags: ['Presentation', 'Project']
    },
    {
      id: 4,
      name: 'Research Paper Draft.docx',
      type: 'word',
      size: '1.2 MB',
      subject: 'Literature',
      uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      starred: true,
      tags: ['Research', 'Draft', 'Paper']
    }
  ]);

  const fileInputRef = useRef(null);
  const subjects = ['All', 'Computer Science', 'Chemistry', 'Business', 'Literature', 'Mathematics'];

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'excel':
        return <FileText className="w-8 h-8 text-green-500" />;
      case 'word':
        return <FileText className="w-8 h-8 text-blue-500" />;
      case 'powerpoint':
        return <FileText className="w-8 h-8 text-orange-500" />;
      case 'image':
        return <Image className="w-8 h-8 text-purple-500" />;
      case 'video':
        return <FileVideo className="w-8 h-8 text-indigo-500" />;
      default:
        return <File className="w-8 h-8 text-slate-500" />;
    }
  };

  const handleFileUpload = (event) => {
    const uploadedFiles = Array.from(event.target.files);
    const newFiles = uploadedFiles.map((file, index) => ({
      id: files.length + index + 1,
      name: file.name,
      type: file.type.includes('image') ? 'image' : 
            file.type.includes('video') ? 'video' : 
            file.name.endsWith('.pdf') ? 'pdf' : 'file',
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      subject: 'Uncategorized',
      uploadedAt: new Date(),
      starred: false,
      tags: []
    }));
    
    setFiles([...newFiles, ...files]);
  };

  const toggleStar = (fileId) => {
    setFiles(files.map(file => 
      file.id === fileId ? { ...file, starred: !file.starred } : file
    ));
  };

  const deleteFile = (fileId) => {
    setFiles(files.filter(file => file.id !== fileId));
    setSelectedFiles(selectedFiles.filter(id => id !== fileId));
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = filter === 'all' || 
                         filter === 'starred' && file.starred ||
                         file.subject.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const formatTimeAgo = (date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">File Manager</h2>
            <p className="text-slate-600">Organize and access your academic files</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <Upload className="w-5 h-5" />
              <span className="font-medium">Upload Files</span>
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            >
              <option value="all">All Files</option>
              <option value="starred">Starred</option>
              {subjects.slice(1).map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span>{filteredFiles.length} files</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Files Display */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        {filteredFiles.length === 0 ? (
          <div className="text-center py-12">
            <File className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-500 mb-2">No files found</h3>
            <p className="text-slate-400">Upload some files to get started</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFiles.map((file) => (
              <div key={file.id} className="group bg-slate-50 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-slate-100 hover:border-indigo-200">
                <div className="flex items-center justify-between mb-3">
                  {getFileIcon(file.type)}
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => toggleStar(file.id)}
                      className={`p-1 rounded ${file.starred ? 'text-yellow-500' : 'text-slate-400 hover:text-yellow-500'}`}
                    >
                      <Star className={`w-4 h-4 ${file.starred ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => deleteFile(file.id)}
                      className="p-1 rounded text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <h4 className="font-medium text-slate-800 mb-1 truncate">{file.name}</h4>
                <p className="text-sm text-slate-600 mb-2">{file.subject}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{file.size}</span>
                  <span>{formatTimeAgo(file.uploadedAt)}</span>
                </div>
                
                {file.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {file.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs">
                        {tag}
                      </span>
                    ))}
                    {file.tags.length > 2 && (
                      <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-full text-xs">
                        +{file.tags.length - 2}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  {getFileIcon(file.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-slate-800 truncate">{file.name}</h4>
                      {file.starred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-slate-600">{file.subject}</span>
                      <span className="text-sm text-slate-500">{file.size}</span>
                      <span className="text-sm text-slate-500">{formatTimeAgo(file.uploadedAt)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleStar(file.id)}
                    className={`p-2 rounded-lg ${file.starred ? 'text-yellow-500' : 'text-slate-400 hover:text-yellow-500'}`}
                  >
                    <Star className={`w-4 h-4 ${file.starred ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => deleteFile(file.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileManager;