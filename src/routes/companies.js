const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCompany, getAllCompanies, getCompanyById, updateCompany, deleteCompany } = require('../services/companies');
const { validate, companySchema } = require('../validators');

router.get('/', async (req, res, next) => {
  try {
    const companies = await getAllCompanies();
    res.json({ status: 'success', data: { companies } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const company = await getCompanyById(req.params.id);
    res.json({ status: 'success', data: { company } });
  } catch (err) { next(err); }
});

router.post('/', auth, async (req, res, next) => {
  try {
    validate(companySchema, req.body);
    const company = await createCompany(req.body);
    res.status(201).json({ status: 'success', data: { id: company.id, ...company } });
  } catch (err) { next(err); }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    validate(companySchema, req.body);
    const company = await updateCompany(req.params.id, req.body);
    res.json({ status: 'success', data: { company } });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await deleteCompany(req.params.id);
    res.json({ status: 'success', message: 'Company deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
