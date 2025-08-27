import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGetVehicleMakeByIdQuery, useUpdateVehicleMakeMutation, VehicleMake } from '../api/vehicleMakeApi';
import VehicleForm from '../components/VehicleForm';
import { fields } from '../utils/constants';
import { vehicleMakeSchema } from '../utils/schemas';

const VehicleMakeEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetVehicleMakeByIdQuery(Number(id));
  const [defaultValues, setDefaultValues] = useState<{ name: string; abrv?: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updateVehicleMake, { isLoading: isUpdating }] = useUpdateVehicleMakeMutation();

  useEffect(() => {
    if (data && data.length > 0) {
      const make = data[0];
      setDefaultValues({ name: make.name, abrv: make.abrv ?? '' })
      setErrorMessage(null);
    } else if (!isLoading) {
      setErrorMessage('Manufacturer not found');
    }
  }, [data, isLoading]);

  if (!id) return <div>Invalid ID</div>;
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading manufacturer.</div>;
  if (!defaultValues) return <div>{errorMessage || 'Loading...'}</div>;

  const onSubmit = async (data: Omit<VehicleMake, 'id'>) => {
    setErrorMessage(null);
    try {
      const dataToUpdate = { id: Number(id), name: data.name, abrv: data.abrv ?? '' };
      await updateVehicleMake(dataToUpdate).unwrap();
      navigate('/vehicle-makes');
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
      <h1 className="heading">Edit Vehicle Manufacturer</h1>
      <VehicleForm
        defaultValues={defaultValues}
        fields={fields}
        onSubmit={onSubmit}
        isSubmitting={isUpdating}
        errorMessage={errorMessage}
        isEditMode={true}
        schema={vehicleMakeSchema}
      />
    </motion.div>
  );
};

export default VehicleMakeEdit;
