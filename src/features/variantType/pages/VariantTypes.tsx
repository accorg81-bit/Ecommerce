import React, { useState, useCallback, useRef } from "react";
import Modal from "@shared/components/layouts/Modal";
import Tabs from "@shared/components/ui/Tabs";
import Button from "@shared/components/ui/Button";
import VariantTypeList from "@variantType/components/VariantTypeList";
import VariantValueList from "@variantType/components/VariantValueList";
import CreateVariantTypeForm from "@variantType/components/CreateVariantTypeForm";
import CreateVariantValueForm from "@variantType/components/CreateVariantValueForm";

const VariantTypes: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Variant Type");
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const refetchTypesRef = useRef<(() => void) | null>(null);
  const refetchValuesRef = useRef<(() => void) | null>(null);

  const handleSetRefetchTypes = useCallback((refetch: () => void) => {
    refetchTypesRef.current = refetch;
  }, []);

  const handleSetRefetchValues = useCallback((refetch: () => void) => {
    refetchValuesRef.current = refetch;
  }, []);

  const tabs = [
    {
      label: "Variant Type",
      active: activeTab === "Variant Type",
      onClick: () => setActiveTab("Variant Type"),
    },
    {
      label: "Variant Value",
      active: activeTab === "Variant Value",
      onClick: () => setActiveTab("Variant Value"),
    },
  ];

  const addButtonText =
    activeTab === "Variant Type" ? "Add Variant Type" : "Add Variant Value";

  return (
    <div>
      <h1 className="text-2xl font-bold text-black mb-6">Variant</h1>
      <div className="flex justify-between items-center mb-6">
        <Tabs tabs={tabs} />
        <Button onClick={() => setCreateModalOpen(true)}>
          {addButtonText}
        </Button>
      </div>

      {activeTab === "Variant Type" && (
        <VariantTypeList onRefetch={handleSetRefetchTypes} />
      )}
      {activeTab === "Variant Value" && (
        <VariantValueList onRefetch={handleSetRefetchValues} />
      )}

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title={
          activeTab === "Variant Type"
            ? "Create New Variant Type"
            : "Create New Variant Value"
        }
      >
        {activeTab === "Variant Type" ? (
          <CreateVariantTypeForm
            onClose={() => setCreateModalOpen(false)}
            onSuccess={() => {
              setCreateModalOpen(false);
              if (refetchTypesRef.current) {
                refetchTypesRef.current();
              }
            }}
          />
        ) : (
          <CreateVariantValueForm
            onClose={() => setCreateModalOpen(false)}
            onSuccess={() => {
              setCreateModalOpen(false);
              if (refetchValuesRef.current) {
                refetchValuesRef.current();
              }
            }}
          />
        )}
      </Modal>
    </div>
  );
};

export default VariantTypes;
