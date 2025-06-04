import { useState, useCallback } from "react";
import type { ChangeEvent } from "react";

export const useForm = <T extends Record<string, any>>(
  initialValues: T,
  validateFn: (values: T) => Partial<Record<keyof T, string>>, 
  onSubmitFn?: (values: T) => void
) => {
  const [formData, setFormData] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target;
      const fieldValue =
        type === "checkbox" && e.target instanceof HTMLInputElement
          ? e.target.checked
          : value;

      setFormData(prev => ({
        ...prev,
        [name]: fieldValue
      }));

      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    },
    []
  );

  const validate = useCallback((): boolean => {
    const validationErrors = validateFn(formData);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  }, [formData, validateFn]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      onSubmitFn?.(formData);
    },
    [formData, validate, onSubmitFn]
  );

  const resetForm = useCallback(() => {
    setFormData(initialValues);
    setErrors({});
  }, [initialValues]);

  return {
    formData,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  };
};
