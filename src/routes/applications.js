const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createApplication, getAllApplications, getApplicationById,
  getApplicationsByUserId, getApplicationsByJobId, updateApplication, deleteApplication,
} = require('../services/applications');
const { validate, applicationSchema, updateApplicationSchema } = require('../validators');

router.post('/', auth, async (req, res, next) => {
  try {
    validate(applicationSchema, req.body);
    const application = await createApplication(req.body);
    res.status(201).json({ status: 'success', data: { id: application.id, ...application } });
  } catch (err) { next(err); }
});

router.get('/', auth, async (req, res, next) => {
  try {
    const applications = await getAllApplications();
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/user/:userId', auth, async (req, res, next) => {
  try {
    const applications = await getApplicationsByUserId(req.params.userId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/job/:jobId', auth, async (req, res, next) => {
  try {
    const applications = await getApplicationsByJobId(req.params.jobId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const application = await getApplicationById(req.params.id);
    res.json({ status: 'success', data: { application } });
  } catch (err) { next(err); }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    validate(updateApplicationSchema, req.body);
    const application = await updateApplication(req.params.id, req.body);
    res.json({ status: 'success', data: { application } });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await deleteApplication(req.params.id);
    res.json({ status: 'success', message: 'Application deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
