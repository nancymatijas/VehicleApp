import { JSX, useEffect } from 'react';
import {
  useForm,
  SubmitHandler,
  FieldValues,
  DefaultValues,
  Path,
  FieldError,
} from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { ObjectSchema } from 'yup';

import InputField from '../components/InputField';
import SelectField from '../components/SelectField';

import '../styles/VehicleForm.css';

export interface Option {
  label: string;
  value: string | number;
}

export interface FieldConfig {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}

export interface SelectFieldConfig extends FieldConfig {
  options: Option[];
  disabled?: boolean;
}

interface VehicleFormProps<T extends FieldValues> {
  defaultValues: DefaultValues<T>;
  fields: FieldConfig[];
  selectFields?: SelectFieldConfig[];
  onSubmit: SubmitHandler<T>;
  isSubmitting: boolean;
  errorMessage?: string | null;
  onCancel?: () => void;
  isEditMode: boolean;
  schema: ObjectSchema<any>;
}

function VehicleForm<T extends FieldValues>({
  defaultValues,
  fields,
  selectFields,
  onSubmit,
  isSubmitting,
  errorMessage,
  onCancel,
  isEditMode,
  schema,
}: VehicleFormProps<T>): JSX.Element {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<T>({
    resolver: yupResolver(schema),
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const wrappedSubmit = (data: T) => onSubmit(data);

  function isFieldError(value: unknown): value is FieldError {
    return typeof value === "object" && value !== null && "message" in value;
  }

  function getFieldError(name: Path<T>): FieldError | undefined {
    const error = errors[name];
    if (isFieldError(error)) {
      return error;
    }
    return undefined;
  }

  return (
    <form onSubmit={handleSubmit(wrappedSubmit)} className="vehicle-form">
      {fields.map((field) => {
        const error = getFieldError(field.name as Path<T>);
        return (
          <InputField
            key={field.name}
            name={field.name as Path<T>}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            required={field.required}
            register={register}
            error={error}
            disabled={isSubmitting}
          />
        );
      })}

      {selectFields?.map((selectField) => {
        const error = getFieldError(selectField.name as Path<T>);
        return (
          <SelectField
            key={selectField.name}
            name={selectField.name as Path<T>}
            label={selectField.label}
            options={selectField.options}
            required={selectField.required}
            register={register}
            error={error}
            disabled={selectField.disabled || isSubmitting}
          />
        );
      })}

      <button type="submit" disabled={isSubmitting} className="vehicle-form__button">
        {isEditMode ? 'Save' : 'Add'}
      </button>

      {onCancel && (
        <button
          type="button"
          onClick={() => {
            reset(defaultValues);
            onCancel();
          }}
          className="vehicle-form__button vehicle-form__button--cancel"
          disabled={isSubmitting}
        >
          Cancel
        </button>
      )}

      {errorMessage && <p className="form-error-message">{errorMessage}</p>}
    </form>
  );
}

export default VehicleForm;
