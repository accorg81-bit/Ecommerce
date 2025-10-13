import React, { useState } from "react";
import Button from "@shared/components/ui/Button";
import ViewCategory from "@category/components/ViewCategory";
import CreateCategoryForm from "@category/components/CreateCategoryForm";
import EditCategoryForm from "@category/components/EditCategoryForm";
import { useCategories } from "@category/hooks/useCategories";
import { useCategory } from "@category/hooks/useGetByIdCategory";
import Modal from "@shared/components/layouts/Modal";
import type { Category } from "@features/category/types/types";
import type { CreateCategoryFormData } from "@features/category/validation";
import { useDeleteCategory } from "@features/category/hooks/useDeleteCategory";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import CategoryTable from "@category/components/CategoryTable";
import LoadingSpinner from "@shared/components/layouts/Loading";
import NoDataMessage from "@shared/components/layouts/NoDataMessage";

const Categories: React.FC = () => {
  const { categories, loading, error, refetch } = useCategories();
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const { deleteCategory, loading: deleteLoading } = useDeleteCategory();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { category: selectedCategory, loading: viewLoading } = useCategory(
    selectedId || ""
  );

  const handleView = (id: string) => {
    setSelectedId(id);
    setViewModalOpen(true);
  };

  const handleEdit = (id: string) => {
    setSelectedId(id);
    setEditModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setSelectedId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (selectedId) {
      await deleteCategory(selectedId, () => {
        setDeleteModalOpen(false);
        setSelectedId(null);
        refetch();
      });
    }
  };

  const mapCategoryToFormData = (
    category: Category
  ): CreateCategoryFormData => ({
    categoryName: category.Category,
    categoryUrl: category.Images || "",
    categoryAltText: category["Alt Text"] || "",
  });

  return (
    <div className="">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Categories</h1>
        <Button onClick={() => setCreateModalOpen(true)}>Add Category</Button>
      </div>

      <div className="card w-full bg-white shadow-xl rounded-xl p-6">
        {loading && <LoadingSpinner message="Fetching categories..." />}
        {error && <div className="text-center text-red-500">{error}</div>}
        {!loading && !error && categories.length === 0 && (
          <NoDataMessage entity="categories" />
        )}
        {!loading && !error && categories.length > 0 && (
          <div className="overflow-x-auto">
            <CategoryTable
              categories={categories}
              handleView={handleView}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          </div>
        )}
      </div>

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Category"
      >
        <CreateCategoryForm
          onClose={() => setCreateModalOpen(false)}
          onSuccess={() => refetch()}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="View Category"
      >
        {viewLoading ? (
          <LoadingSpinner message="Loading category details..." />
        ) : (
          selectedCategory && <ViewCategory category={selectedCategory} />
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Category"
      >
        {viewLoading ? (
          <LoadingSpinner message="Loading category details..." />
        ) : (
          selectedCategory && (
            <EditCategoryForm
              category={mapCategoryToFormData(selectedCategory)}
              id={selectedId || ""}
              onClose={() => setEditModalOpen(false)}
              onSuccess={() => {
                setEditModalOpen(false);
                refetch();
              }}
            />
          )
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Delete"
        message="Are you sure you want to delete this category? This action cannot be undone."
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default Categories;
