import os
import zipfile

WORKSPACE = r"D:\Actinura"

def make_zip(source_dir, output_zip_path, folder_name_in_zip, exclude_dirs={"node_modules", ".git"}):
    print(f"Creating {output_zip_path} from {source_dir}...")
    with zipfile.ZipFile(output_zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(source_dir):
            # Exclude specified directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            for file in files:
                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, source_dir)
                archive_name = os.path.join(folder_name_in_zip, rel_path)
                zf.write(file_path, archive_name)
    
    size_mb = os.path.getsize(output_zip_path) / (1024 * 1024)
    print(f"  -> Done! Size: {size_mb:.2f} MB ({output_zip_path})")

def make_full_project_zip(root_dir, output_zip_path, exclude_dirs={"node_modules", ".git"}, exclude_exts={".zip"}):
    print(f"Creating {output_zip_path} from {root_dir}...")
    with zipfile.ZipFile(output_zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(root_dir):
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            for file in files:
                ext = os.path.splitext(file)[1].lower()
                if ext in exclude_exts:
                    continue
                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, root_dir)
                zf.write(file_path, rel_path)
    
    size_mb = os.path.getsize(output_zip_path) / (1024 * 1024)
    print(f"  -> Done! Size: {size_mb:.2f} MB ({output_zip_path})")

# 1. Frontend ZIP
make_zip(
    source_dir=os.path.join(WORKSPACE, "frontend"),
    output_zip_path=os.path.join(WORKSPACE, "frontend.zip"),
    folder_name_in_zip="frontend",
    exclude_dirs={"node_modules", ".git"}
)

# 2. Backend ZIP
make_zip(
    source_dir=os.path.join(WORKSPACE, "backend"),
    output_zip_path=os.path.join(WORKSPACE, "backend.zip"),
    folder_name_in_zip="backend",
    exclude_dirs={"node_modules", ".git"}
)

# 3. Full Project ZIP (Clean without node_modules)
make_full_project_zip(
    root_dir=WORKSPACE,
    output_zip_path=os.path.join(WORKSPACE, "actinura-full-project.zip"),
    exclude_dirs={"node_modules", ".git"},
    exclude_exts={".zip"}
)
