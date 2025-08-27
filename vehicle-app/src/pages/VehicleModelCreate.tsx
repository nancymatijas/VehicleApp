import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCreateVehicleModelMutation, VehicleModel } from '../api/vehicleModelApi';
import { useGetVehicleMakesQuery } from '../api/vehicleMakeApi';
import VehicleForm, { SelectFieldConfig, Option } from '../components/VehicleForm';
import { fields } from '../utils/constants';
import { vehicleModelSchema } from '../utils/schemas';

const VehicleModelCreate: React.FC = () => {
  const navigate = useNavigate();
  const { data: makes, isLoading: isLoadingMakes } = useGetVehicleMakesQuery();
  const [createVehicleModel, { isLoading: isCreating }] = useCreateVehicleModelMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const makesOptions: Option[] = makes ? makes.map(m => ({ label: m.name, value: m.id })) : [];

  const selectFields: SelectFieldConfig[] = [{
    label: 'Manufacturer',
    name: 'make_id',
    options: makesOptions,
    required: true,
    disabled: isLoadingMakes || isCreating,
  }];

  const defaultValues = { name: '', abrv: '', make_id: makesOptions.length > 0 ? makesOptions[0].value as number : 0 };

  const onSubmit = async (data: Omit<VehicleModel, 'id'>) => {
    setErrorMessage(null);
    try {
      await createVehicleModel(data).unwrap();
      navigate('/vehicle-models');
    } catch {
      setErrorMessage('Error saving data.');
    }
  };

  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="heading">Create Vehicle Model</h1>
      <VehicleForm
        defaultValues={defaultValues}
        fields={fields}
        selectFields={selectFields}
        onSubmit={onSubmit}
        isSubmitting={isCreating}
        errorMessage={errorMessage}
        isEditMode={false}
        schema={vehicleModelSchema}
      />
    </motion.div>
  );
};

export default VehicleModelCreate;
