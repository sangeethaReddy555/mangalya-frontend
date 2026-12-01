import { useRef, useState } from "react";

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function SpreadsheetUpload({ file, onFileSelect, onFileRemove, disabled = false, parsing = false }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const browse = () => inputRef.current?.click();
  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) onFileSelect(event.dataTransfer.files?.[0]);
  };
  const handleInputChange = (event) => {
    const selectedFile = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (selectedFile) onFileSelect(selectedFile);
  };

  return (
    <div className="spreadsheet-upload">
      <input
        ref={inputRef}
        className="spreadsheet-file-input"
        type="file"
        accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
        aria-label="Choose an Excel spreadsheet"
        disabled={disabled}
        onChange={handleInputChange}
      />
      {file ? (
        <div className={`spreadsheet-file-card${parsing ? " is-parsing" : ""}`}>
          <span className="spreadsheet-file-icon" aria-hidden="true">
            <svg viewBox="0 0 32 36" fill="none">
              <path d="M6 1.5h13l8 8V32a2.5 2.5 0 0 1-2.5 2.5h-18A2.5 2.5 0 0 1 4 32V4a2.5 2.5 0 0 1 2-2.5Z" />
              <path d="M19 2v8h8M9 19h14M9 23h14M9 27h10" />
              <path className="spreadsheet-file-icon-mark" d="m11 13 3 4m0-4-3 4" />
            </svg>
          </span>
          <div className="spreadsheet-file-details">
            <strong title={file.name}>{file.name}</strong>
            <span>{formatFileSize(file.size)} · Excel spreadsheet</span>
          </div>
          <div className="spreadsheet-file-actions">
            <button className="btn small ghost" type="button" disabled={disabled} onClick={browse}>Replace file</button>
            <button className="spreadsheet-remove-button" type="button" disabled={disabled} onClick={onFileRemove}>Remove</button>
          </div>
        </div>
      ) : (
        <div
          className={`spreadsheet-dropzone${dragging ? " is-dragging" : ""}`}
          onDragEnter={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
          }}
          onDrop={handleDrop}
          aria-disabled={disabled}
        >
          <span className="spreadsheet-upload-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path d="M13 33H10a7 7 0 0 1-.7-14A13 13 0 0 1 34 15a9 9 0 0 1 3 18h-2" />
              <path d="M24 39V23m0 0-6 6m6-6 6 6" />
            </svg>
          </span>
          <strong>Drag and drop your spreadsheet here</strong>
          <span className="spreadsheet-dropzone-or">or</span>
          <button className="btn small ghost" type="button" disabled={disabled} onClick={browse}>Browse files</button>
          <small>Excel files only (.xlsx, .xls) · Maximum file size 10 MB</small>
        </div>
      )}
      {parsing && (
        <div className="spreadsheet-progress" role="status">
          <div className="spreadsheet-progress-copy">Reading spreadsheet and validating rows...</div>
          <div className="spreadsheet-progress-track" role="progressbar" aria-label="Reading spreadsheet" aria-valuemin="0" aria-valuemax="100">
            <span />
          </div>
        </div>
      )}
    </div>
  );
}
