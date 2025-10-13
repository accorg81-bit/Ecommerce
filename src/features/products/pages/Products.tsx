import React, { useState, useCallback } from "react";
import Button from "@shared/components/ui/Button";
import ViewProduct from "@products/components/ViewProduct";
import CreateProductForm from "@products/components/CreateProductForm";
import EditProductForm from "@products/components/EditProductForm";
import ProductTable from "@products/components/ProductTable";
import { useProducts } from "@products/hooks/useProducts";
import { useDeleteProduct } from "@products/hooks/useDeleteProduct";
import type { Product } from "@products/types/types";
import Modal from "@shared/components/layouts/Modal";
import ConfirmationModal from "@shared/components/layouts/ConfirmationModal";
import LoadingSpinner from "@shared/components/layouts/Loading";
import NoDataMessage from "@shared/components/layouts/NoDataMessage";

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

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text">
          Products
        </h1>
        <Button onClick={() => setCreateModalOpen(true)}>Create Product</Button>
      </div>

      <div className="bg-white shadow-2xl rounded-2xl p-6">
        {loading && <LoadingSpinner message="Fetching products..." />}
        {error && (
          <div className="text-center text-red-500 text-lg">{error}</div>
        )}
        {deleteError && (
          <div className="text-center text-red-500 text-lg">{deleteError}</div>
        )}
        {!loading && !error && products.length === 0 && (
          <NoDataMessage entity="products" />
        )}
        {!loading && !error && products.length > 0 && (
          <ProductTable
            products={products}
            handleView={handleView}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            deleteLoading={deleteLoading}
            baseUrl={baseUrl}
          />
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
