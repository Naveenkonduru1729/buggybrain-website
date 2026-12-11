import { createClient } from "npm:@supabase/supabase-js@2.49.1";
import nodemailer from "npm:nodemailer@6.9.16";
const allowedOrigins=new Set(["https://buggybrain.in","https://www.buggybrain.in","https://buggybrain-v2-games-preview.naveenkonduru1729.workers.dev"]);
const corsFor=(origin:string|null)=>({"Access-Control-Allow-Origin":origin&&allowedOrigins.has(origin)?origin:"https://buggybrain.in","Vary":"Origin","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"});
const json=(body,status=200,origin:string|null=null)=>new Response(JSON.stringify(body),{status,headers:{...corsFor(origin),"Content-Type":"application/json"}});
const escapeHtml=(s:string)=>String(s??"").replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] as string));
Deno.serve(async(req)=>{
 const origin=req.headers.get("Origin");
 if(req.method==="OPTIONS")return new Response("ok",{headers:corsFor(origin)});
 if(req.method!=="POST")return json({error:"Method not allowed"},405,origin);
 const auth=req.headers.get("Authorization")||"";
 if(!auth.startsWith("Bearer "))return json({error:"Authentication required"},401,origin);
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")||Deno.env.get("SUPABASE_PUBLISHABLE_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}}});
 const {data:userData,error:userError}=await userClient.auth.getUser();
 if(userError||!userData.user)return json({error:"Invalid session"},401,origin);
 const {data:isAdmin}=await userClient.rpc("is_feedback_admin");
 const admin=isAdmin===true;
 const body=await req.json().catch(()=>({}));
 const serviceClient=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 let submissionId=typeof body.submission_id==="string"?body.submission_id:null;
 let notificationId=typeof body.notification_id==="string"?body.notification_id:null;
 if(!submissionId&&!notificationId)return json({error:"Provide submission_id or notification_id"},400,origin);
 let notification:any=null;
 if(notificationId){const {data,error}=await serviceClient.from("feedback_notifications").select("*").eq("id",notificationId).eq("channel","email").eq("event_type","new_submission").maybeSingle();if(error||!data)return json({error:"Notification not found"},404,origin);notification=data;submissionId=data.submission_id;}
 const {data:submission,error:submissionError}=await serviceClient.from("feedback_submissions").select("*").eq("id",submissionId).maybeSingle();
 if(submissionError||!submission)return json({error:"Feedback not found"},404,origin);
 if(submission.user_id!==userData.user.id&&!admin)return json({error:"Not authorized"},403,origin);
 if(!notification){const {data,error}=await serviceClient.from("feedback_notifications").select("*").eq("submission_id",submissionId).eq("channel","email").eq("event_type","new_submission").maybeSingle();if(error||!data)return json({error:"Email notification is not queued"},404,origin);notification=data;}
 if(notification.delivery_status==="sent")return json({status:"sent",message:"This notification was already delivered."},200,origin);
 const now=new Date().toISOString(),stale=new Date(Date.now()-10*60*1000).toISOString();
 let claim=serviceClient.from("feedback_notifications").update({delivery_status:"processing",attempts:(notification.attempts||0)+1,last_error:null,updated_at:now}).eq("id",notification.id);
 if(notification.delivery_status==="processing")claim=claim.lt("updated_at",stale);else claim=claim.in("delivery_status",["pending","failed"]);
 const {data:claimed,error:claimError}=await claim.select("id").maybeSingle();
 if(claimError||!claimed)return json({status:"processing",message:"A notification attempt is already in progress."},409,origin);
 try{
  const smtpUser=Deno.env.get("ZOHO_SMTP_USER"),smtpPass=Deno.env.get("ZOHO_SMTP_PASSWORD");
  if(!smtpUser||!smtpPass)throw new Error("Zoho SMTP credentials are not configured in Supabase function secrets.");
  const transporter=nodemailer.createTransport({host:"smtp.zoho.in",port:465,secure:true,auth:{user:smtpUser,pass:smtpPass}});
  let attachmentLink="";
  if(submission.attachment_path){const {data,error}=await serviceClient.storage.from("feedback-attachments").createSignedUrl(submission.attachment_path,604800);if(error)throw error;attachmentLink=data.signedUrl;}
  const cat=String(submission.category).replaceAll("_"," ");
  const ref="FB-"+submission.id.slice(0,8).toUpperCase();
  const lines=["Feedback ID: "+ref,"Database ID: "+submission.id,"Category: "+cat,"Subject: "+submission.subject,"Description:",submission.description,"Related game: "+(submission.related_game||"Not specified"),"User ID: "+submission.user_id,"Contact email: "+(submission.contact_email||"Not provided"),"Submitted: "+submission.created_at,"Admin dashboard: https://buggybrain.in/feedback/admin","Attachment: "+(attachmentLink||"None")];
  const result=await transporter.sendMail({from:smtpUser,to:"founder@buggybrain.in",replyTo:submission.contact_email||undefined,subject:"[BuggyBrain] "+cat+" — "+ref,text:lines.join("\n"),html:"<h2>New BuggyBrain feedback</h2><p><b>Feedback ID:</b> "+escapeHtml(ref)+"</p><p><b>Category:</b> "+escapeHtml(cat)+"</p><p><b>Subject:</b> "+escapeHtml(submission.subject)+"</p><p><b>Description:</b><br>"+escapeHtml(submission.description).replaceAll("\n","<br>")+"</p><p><b>Related game:</b> "+escapeHtml(submission.related_game||"Not specified")+"</p><p><b>User ID:</b> "+escapeHtml(submission.user_id)+"</p><p><b>Contact email:</b> "+escapeHtml(submission.contact_email||"Not provided")+"</p><p><b>Submitted:</b> "+escapeHtml(submission.created_at)+"</p>"+(attachmentLink?"<p><a href=\""+escapeHtml(attachmentLink)+"\">Open private attachment (link expires in 7 days)</a></p>":"")+"<p><a href=\"https://buggybrain.in/feedback/admin\">Open feedback dashboard</a></p>"});
  await serviceClient.from("feedback_notifications").update({delivery_status:"sent",provider_message_id:result.messageId||null,last_error:null,updated_at:new Date().toISOString()}).eq("id",notification.id);
  return json({status:"sent",feedback_id:ref},200,origin);
 }catch(error){
  const message=String(error?.message||error).slice(0,2000);
  await serviceClient.from("feedback_notifications").update({delivery_status:"failed",last_error:message,updated_at:new Date().toISOString()}).eq("id",notification.id);
  return json({status:"failed",error:message},502,origin);
 }
});
