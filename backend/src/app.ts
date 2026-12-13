import express from 'express'; import cors from 'cors';
import auth from './routes/auth.js'; import events from './routes/events.js'; import bookings from './routes/bookings.js';
export const app=express();
app.use(cors({origin:process.env.CLIENT_URL?.split(',')||true}));app.use(express.json());
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'EVENTORA API'}));
app.use('/api/auth',auth);app.use('/api/events',events);app.use('/api/bookings',bookings);
app.use((err:any,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{console.error(err);if(err.name==='ZodError')return res.status(400).json({error:'Invalid request data',details:err.issues});res.status(err.status||500).json({error:err.status?err.message:'Internal server error'});});
