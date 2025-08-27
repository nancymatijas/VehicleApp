import * as yup from 'yup';

export const vehicleMakeSchema = yup.object({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(20, 'Name must be at most 20 characters')
    .matches(/^[A-Za-z0-9 \-]+$/, 'Invalid name format'),
  abrv: yup.string().max(10, 'Abbreviation must be at most 10 characters').nullable(),
});

export const vehicleModelSchema = yup.object({
  name: yup.string().required('Name is required').min(2).max(20),
  abrv: yup.string().max(10).nullable(),
  make_id: yup.number().required('Manufacturer is required'),
});
