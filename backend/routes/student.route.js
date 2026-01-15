import express from 'express'
import { addStudent, getAllStudent } from '../controllers/student.controller.js';
import authJwt from '../middlewares/authSchool.middleware.js';


const route = express.Router();


route.use(authJwt);
route.post('/addstudent', addStudent);
route.get('/getstudent', getAllStudent);

export default route;