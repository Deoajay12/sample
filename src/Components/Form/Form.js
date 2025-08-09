import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextField, FormHelperText } from '@mui/material';

const Form = () => {
  const [formData, setFormData] = useState({});

   const {
        handleSubmit,
        control,
        reset,
        setValue,
        formState: { errors }

    } = useForm({ value: formData })

  const onSubmit = (data) => {
    console.log('Submitted Data:', data);
    setFormData(data);
    reset(); // optional: reset form after submit
  };

  return (
    <div className='container mt-5'>
      <h1 className='text-dark'>Form Component</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='mb-3'>
          <div className='form-group'>
            <Controller
              name='name'
              control={control}
              rules={{ required: 'Name is required' }} // <-- validation rule here
              render={({ field }) => (
                <TextField
                  {...field}
                  variant='outlined'
                  label='Startup Name *'
                  placeholder='Enter your name'
                  fullWidth
                  error={!!errors.name}
                />
              )}
            />
            {errors.name && (
              <FormHelperText className='text-danger'>
                {errors.name.message}
              </FormHelperText>
            )}
          </div>
        </div>
        <button type='submit' className='btn btn-primary'>
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
