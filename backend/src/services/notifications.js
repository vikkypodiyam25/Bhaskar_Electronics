import nodemailer from 'nodemailer';
let transport;
function getTransport(){if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS)return null;if(!transport)transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT)||587,secure:Number(process.env.SMTP_PORT)===465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});return transport;}
export async function notifyBusiness(subject,text){const mailer=getTransport();if(!mailer)return;try{await mailer.sendMail({from:process.env.MAIL_FROM||process.env.SMTP_USER,to:process.env.MAIL_TO||'Bhaskarviru27@gmail.com',subject,text});}catch(error){console.error('Email notification failed:',error.message);}}
