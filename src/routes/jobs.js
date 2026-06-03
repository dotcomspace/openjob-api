const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createJob, getAllJobs, getJobById, getJobsByCompanyId, getJobsByCategoryId, updateJob, deleteJob } = require('../services/jobs');
const { validate, jobSchema } = require('../validators');

router.get('/', async (req, res, next) => {
  try {
    const jobs = await getAllJobs(req.query);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
});

router.get('/company/:companyId', async (req, res, next) => {
  try {
    const jobs = await getJobsByCompanyId(req.params.companyId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
});

router.get('/category/:categoryId', async (req, res, next) => {
  try {
    const jobs = await getJobsByCategoryId(req.params.categoryId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const job = await getJobById(req.params.id);
    res.json({ status: 'success', data: { job } });
  } catch (err) { next(err); }
});

router.post('/', auth, async (req, res, next) => {
  try {
    validate(jobSchema, req.body);
    const job = await createJob(req.body);
    res.status(201).json({ status: 'success', data: { id: job.id, ...job } });
  } catch (err) { next(err); }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    validate(jobSchema, req.body);
    const job = await updateJob(req.params.id, req.body);
    res.json({ status: 'success', data: { job } });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await deleteJob(req.params.id);
    res.json({ status: 'success', message: 'Job deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
