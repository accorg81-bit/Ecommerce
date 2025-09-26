import React, { useState, useCallback, useRef } from "react";
import ActionButton from "@shared/components/ui/ActionButton";
import ViewProduct from "@products/components/ViewProduct";
import CreateProductForm from "@products/components/CreateProductForm";
import EditProductForm from "@products/components/EditProductForm";
import { useProducts } from "@products/hooks/useProducts";
import { useDeleteProduct } from "@products/hooks/useDeleteProduct";
import type { Product } from "@products/types/types";
import viewIcon from "@shared/assets/icons/InfoIcon.svg";
import editIcon from "@shared/assets/icons/EditIcon.svg";
import deleteIcon from "@shared/assets/icons/DeleteIcon.svg";
import Modal from "@shared/components/layouts/Modal";
import type { Column } from "@shared/types/types";
import Table from "@shared/components/layouts/Table";
import Button from "@shared/components/ui/Button";
import _ from "lodash";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";

const Products: React.FC = () => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const { products, loading, error, refetch } = useProducts();
  const {
    deleteProduct,
    loading: deleteLoading,
    error: deleteError,
  } = useDeleteProduct();
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const handleView = useCallback((product: Product) => {
    setSelectedProduct(product);
    setViewModalOpen(true);
  }, []);

  const handleEdit = useCallback((product: Product) => {
    setSelectedProductId(product.id);
    setEditModalOpen(true);
  }, []);

  const handleDelete = useCallback((product: Product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (productToDelete?.id) {
      await deleteProduct(productToDelete.id, () => {
        setDeleteModalOpen(false);
        setProductToDelete(null);
        refetch();
      });
    }
  }, [productToDelete, deleteProduct, refetch]);

  const handleCreateSuccess = useCallback(() => {
    setCreateModalOpen(false);
    refetch();
  }, [refetch]);

  const handleEditSuccess = useCallback(() => {
    setEditModalOpen(false);
    refetch();
  }, [refetch]);

  const columns: Column<Product>[] = _.map(
    [
      {
        key: "Url",
        header: "Image",
        render: (value: string | null, row: Product) => {
          const errorHandled = useRef(false);

          return value ? (
            <div className="flex justify-center items-center">
              <img
                src={`${baseUrl}${value}`}
                alt={row["Alt Text"] || "No Alt text"}
                className="w-16 h-16 object-cover rounded-lg shadow-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!errorHandled.current) {
                    target.src = "/placeholder-image.jpg";
                    target.alt = "Image not available";
                    errorHandled.current = true;
                  }
                }}
              />
            </div>
          ) : (
            row["Alt Text"] || "N/A"
          );
        },
      },
      { key: "Product", header: "Product Name" },
      { key: "Category", header: "Category" },
      {
        key: "Price",
        header: "Price",
        render: (value: number) => `$${value.toFixed(2)}`,
      },
      { key: "Remaining Stock", header: "Stock" },
      {
        key: "actions",
        header: "Actions",
        render: (_: unknown, row: Product) => (
          <div className="flex justify-center items-center space-x-2">
            <ActionButton
              iconSrc={viewIcon}
              onClick={() => handleView(row)}
              altText="View Product"
              className="hover:bg-gray-100 rounded-full p-2 transition"
            />
            <ActionButton
              iconSrc={editIcon}
              onClick={() => handleEdit(row)}
              altText="Edit Product"
              className="hover:bg-gray-100 rounded-full p-2 transition"
            />
            <ActionButton
              iconSrc={deleteIcon}
              onClick={() => handleDelete(row)}
              altText="Delete Product"
              className="hover:bg-red-100 rounded-full p-2 transition"
              disabled={deleteLoading}
            />
          </div>
        ),
      },
    ],
    (column) => column
  );

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text">
          Products
        </h1>
        <Button onClick={() => setCreateModalOpen(true)}>Create Product</Button>
      </div>

      <div className="bg-white shadow-2xl rounded-2xl p-6">
        {loading && (
          <div className="text-center text-gray-600 text-lg">Loading...</div>
        )}
        {error && (
          <div className="text-center text-red-500 text-lg">{error}</div>
        )}
        {deleteError && (
          <div className="text-center text-red-500 text-lg">{deleteError}</div>
        )}
        {!loading && !error && products.length === 0 && (
          <div className="text-center text-gray-500 text-lg">
            No products found.
          </div>
        )}
        {!loading && !error && products.length > 0 && (
          <div className="overflow-x-auto">
            <Table
              data={products}
              columns={columns}
              className="min-w-full divide-y divide-gray-200"
            />
          </div>
        )}
      </div>

      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="View Product"
        className="max-w-2xl"
      >
        {selectedProduct && <ViewProduct product={selectedProduct} />}
      </Modal>

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Product"
        className="max-w-3xl"
      >
        <CreateProductForm
          onClose={() => setCreateModalOpen(false)}
          onSuccess={handleCreateSuccess}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Product"
        className="max-w-3xl"
      >
        {selectedProductId && (
          <EditProductForm
            productId={selectedProductId}
            onClose={() => setEditModalOpen(false)}
            onSuccess={handleEditSuccess}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Delete"
        message={`Are you sure you want to delete ${
          productToDelete?.Product || "this product"
        }? This action cannot be undone.`}
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default Products;
