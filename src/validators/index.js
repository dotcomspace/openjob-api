const Joi = require('joi');
const { ValidationError } = require('../exceptions');

const validate = (schema, data) => {
  const { error } = schema.validate(data, { abortEarly: false });
  if (error) {
    throw new ValidationError(error.details.map((d) => d.message).join(', '));
  }
};

const userSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin').default('user'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const deleteTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const companySchema = Joi.object({
  name: Joi.string().required(),
  location: Joi.string().required(),
  description: Joi.string().allow('', null).optional(),
});

const categorySchema = Joi.object({
  name: Joi.string().required(),
});

const jobSchema = Joi.object({
  company_id: Joi.string().required(),
  category_id: Joi.string().required(),
  title: Joi.string().required(),
  description: Joi.string().allow('', null).optional(),
  job_type: Joi.string().allow('', null).optional(),
  experience_level: Joi.string().allow('', null).optional(),
  salary_min: Joi.number().allow(null).optional(),
  salary_max: Joi.number().allow(null).optional(),
  location: Joi.string().allow('', null).optional(),
});

const applicationSchema = Joi.object({
  user_id: Joi.string().required(),
  job_id: Joi.string().required(),
  status: Joi.string().valid('pending', 'accepted', 'rejected').default('pending'),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid('pending', 'accepted', 'rejected').required(),
});

module.exports = {
  validate,
  userSchema,
  loginSchema,
  refreshTokenSchema,
  deleteTokenSchema,
  companySchema,
  categorySchema,
  jobSchema,
  applicationSchema,
  updateApplicationSchema,
};
