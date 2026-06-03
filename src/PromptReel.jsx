import { useState } from "react";
import { Copy, Check, X, Eye, Heart, Code2, Play, TrendingUp, Clock, Zap,
         ArrowLeft, Mail, Globe, Briefcase, MapPin, MessageCircle, Upload,
         Image as ImageIcon, User, ChevronRight, Link,
         Send, MessageSquare, Calendar, DollarSign, Users } from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400&family=Noto+Sans+JP:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{background:#EEF3FA;color:#1B2D4F;font-family:'Noto Sans JP',sans-serif;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(59,130,246,.2);border-radius:4px}
.platform{min-height:100vh;background:#EEF3FA}

/* ─ HEADER ─ */
.hdr{position:sticky;top:0;z-index:50;background:rgba(254,253,248,.95);backdrop-filter:blur(20px);border-bottom:1px solid rgba(99,102,241,.1);padding:13px 28px;display:flex;align-items:center;justify-content:space-between}
.logo{font-family:'Noto Serif JP',serif;font-size:18px;letter-spacing:.3px;color:#1B2D4F;font-weight:400;cursor:pointer;display:flex;align-items:center;gap:8px}
.logo em{color:#6366F1;font-style:italic;font-weight:400}
.logo-mark{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#6366F1,#A78BFA);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.logo-text{display:flex;flex-direction:column;line-height:1}
.logo-sub{font-size:10px;color:#A78BFA;letter-spacing:1.5px;font-family:'Noto Sans JP',sans-serif;font-weight:300;margin-top:1px}
.hdr-right{display:flex;align-items:center;gap:10px}
.hdr-stat{font-size:12px;color:#93A8C4;display:flex;align-items:center;gap:5px}
.btn-outline{padding:6px 16px;border-radius:8px;border:1.5px solid rgba(37,99,235,.3);background:transparent;color:#2563EB;font-family:'Noto Sans JP',sans-serif;font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;white-space:nowrap}
.btn-outline:hover{background:#2563EB;color:#fff;border-color:#2563EB}
.btn-solid{padding:6px 16px;border-radius:8px;border:none;background:#2563EB;color:#fff;font-family:'Noto Sans JP',sans-serif;font-size:12.5px;font-weight:500;cursor:pointer;transition:opacity .18s}
.btn-solid:hover{opacity:.85}
.back-btn{display:flex;align-items:center;gap:6px;font-size:13px;color:#7889A4;cursor:pointer;padding:6px 10px;border-radius:8px;border:none;background:transparent;transition:all .18s;font-family:'Noto Sans JP',sans-serif}
.back-btn:hover{color:#2563EB;background:rgba(37,99,235,.06)}

/* ─ CONTROLS ─ */
.ctrl{padding:12px 24px;display:flex;gap:6px;align-items:center;border-bottom:1px solid rgba(99,102,241,.1);overflow-x:auto;scrollbar-width:none;background:rgba(254,253,248,.9)}
.ctrl::-webkit-scrollbar{display:none}
.sep{width:1px;height:18px;background:rgba(59,130,246,.15);flex-shrink:0;margin:0 4px}
.pill{padding:5px 16px;border-radius:100px;border:1px solid rgba(59,130,246,.2);background:transparent;color:#7889A4;font-family:'Noto Sans JP',sans-serif;font-size:12px;cursor:pointer;transition:all .18s;white-space:nowrap;flex-shrink:0;display:flex;align-items:center;gap:5px}
.pill:hover{border-color:#2563EB;color:#2563EB;background:rgba(37,99,235,.05)}
.pill.active{background:#2563EB;border-color:#2563EB;color:#fff;font-weight:500}
.pill.seedance.active{background:#F59E0B;border-color:#F59E0B;color:#000}
.pill.veo.active{background:#4285F4;border-color:#4285F4}
.pill.kling.active{background:#0891B2;border-color:#0891B2}
.pill.runway.active{background:#7C3AED;border-color:#7C3AED}
.pill.sora.active{background:#111827;border-color:#111827}
.pill.luma.active{background:#059669;border-color:#059669}
.pill.pika.active{background:#DB2777;border-color:#DB2777}
.pill.hailuo.active{background:#EA580C;border-color:#EA580C}
.pill.wan.active{background:#DC2626;border-color:#DC2626}
.pill.hunyuanvideo.active{background:#0369A1;border-color:#0369A1}
.pill.cogvideox.active{background:#6D28D9;border-color:#6D28D9}
.pill.mochi.active{background:#0F766E;border-color:#0F766E}

/* ─ COLLECTION COLUMNS ─ */
.collection{columns:4;column-gap:12px;padding:18px 20px 60px}
.col-item{break-inside:avoid;margin-bottom:12px}
@media(max-width:1100px){.collection{columns:3}}
@media(max-width:700px){.collection{columns:2;column-gap:8px;padding:12px 10px 60px}}
@media(max-width:400px){.collection{columns:2;column-gap:6px;padding:8px 8px 60px}}

/* ─ VIDEO CARD ─ */
.vcard{border-radius:14px;overflow:hidden;cursor:pointer;background:#fff;border:1px solid rgba(99,102,241,.1);transition:all .22s;position:relative;display:flex;flex-direction:column}
.vcard:hover{transform:translateY(-4px);box-shadow:0 14px 40px rgba(99,102,241,.13),0 2px 8px rgba(99,102,241,.06);border-color:rgba(99,102,241,.28)}
.vcard-thumb{width:100%;aspect-ratio:3/4;overflow:hidden;position:relative;background:#F0EEF8;flex-shrink:0}
.vcard-thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s ease}
.vcard:hover .vcard-thumb img{transform:scale(1.06)}
.play-layer{position:absolute;inset:0;opacity:0;transition:opacity .22s;background:linear-gradient(to top,rgba(15,10,40,.55) 0%,transparent 50%);display:flex;align-items:center;justify-content:center}
.vcard:hover .play-layer{opacity:1}
.play-ring{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.9);background:rgba(99,102,241,.3);display:flex;align-items:center;justify-content:center;animation:pring 1.6s ease-in-out infinite}
@keyframes pring{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.18);opacity:.65}}
.prog-bar{position:absolute;bottom:0;left:0;right:0;height:3px;background:rgba(99,102,241,.12);opacity:0;transition:opacity .2s}
.vcard:hover .prog-bar{opacity:1}
.prog-fill{height:100%;background:linear-gradient(90deg,#6366F1,#A78BFA);animation:prog 4s linear infinite}
@keyframes prog{from{width:0%}to{width:100%}}
.mbadge{position:absolute;top:8px;right:8px;padding:3px 9px;border-radius:6px;font-size:10px;font-weight:700;letter-spacing:.5px;backdrop-filter:blur(10px)}
.cx-dots{position:absolute;top:9px;left:9px;display:flex;gap:3px}
.cxd{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.35)}
.cxd.on{background:#fff}
.cinfo{padding:10px 12px 12px;background:#fff;flex:1;display:flex;flex-direction:column;gap:6px}
.ctitle{font-size:12.5px;font-weight:500;color:#1B2D4F;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.45}
.cstats{display:flex;gap:8px}
.cstat{display:flex;align-items:center;gap:3px;font-size:11px;color:#C4CEDC}
.cfooter{display:flex;align-items:center;justify-content:space-between;margin-top:auto}
.cav-row{display:flex;align-items:center;gap:5px;cursor:pointer;min-width:0}
.cav-row:hover .cname{color:#6366F1}
.cav{width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;color:#fff;flex-shrink:0}
.cname{font-size:11.5px;color:#93A8C4;transition:color .15s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.like-btn{display:flex;align-items:center;gap:4px;padding:4px 8px;border-radius:100px;border:1px solid rgba(239,68,68,.18);background:transparent;cursor:pointer;font-family:'Noto Sans JP',sans-serif;font-size:11px;color:#C4CEDC;transition:all .2s;flex-shrink:0}
.like-btn:hover{border-color:rgba(239,68,68,.4);color:#F87171;background:rgba(239,68,68,.05)}
.like-btn.liked{background:rgba(239,68,68,.07);border-color:rgba(239,68,68,.3);color:#EF4444}

/* ─ OVERLAY ─ */
.ov-bg{position:fixed;inset:0;z-index:100;background:rgba(10,20,50,.82);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:20px;animation:bdfade .2s ease;overflow:hidden}
@keyframes bdfade{from{opacity:0}to{opacity:1}}
.ov-panel{display:flex;width:100%;max-width:1020px;height:88vh;background:#fff;border:1px solid rgba(37,99,235,.18);border-radius:18px;overflow:hidden;box-shadow:0 32px 80px rgba(15,30,80,.2);animation:panelin .28s cubic-bezier(.34,1.56,.64,1)}
@keyframes panelin{from{transform:scale(.93);opacity:0}to{transform:scale(1);opacity:1}}
.ov-left{flex:1;min-width:0;background:#F5F3FF;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.ov-left img{width:100%;height:100%;object-fit:cover}
.ov-live{position:absolute;bottom:14px;left:14px;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.88);border:1px solid rgba(37,99,235,.2);border-radius:100px;padding:5px 11px;font-size:11px;color:#2563EB;backdrop-filter:blur(8px)}
.ldot{width:6px;height:6px;border-radius:50%;background:#2563EB;animation:ldot 1s ease-in-out infinite}
@keyframes ldot{0%,100%{opacity:1}50%{opacity:.25}}
.ov-right{width:340px;flex-shrink:0;border-left:1px solid rgba(59,130,246,.1);display:flex;flex-direction:column;overflow-y:auto;scrollbar-width:thin;background:#FAFCFF;min-height:0}
.ovh{padding:18px 18px 14px;border-bottom:1px solid rgba(59,130,246,.1);display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.ovh-title{font-family:'Noto Serif JP',serif;font-size:16px;line-height:1.5;color:#1B2D4F;font-weight:400}
.xbtn{width:28px;height:28px;border-radius:7px;flex-shrink:0;border:1px solid rgba(59,130,246,.15);background:transparent;color:#93A8C4;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s}
.xbtn:hover{background:#EEF3FA;color:#2563EB}
.ov-creator-card{padding:14px 18px;border-bottom:1px solid rgba(59,130,246,.1);cursor:pointer;transition:background .18s}
.ov-creator-card:hover{background:#F0F5FB}
.ov-creator-inner{display:flex;align-items:flex-start;gap:10px}
.ov-av{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;flex-shrink:0}
.ov-cname{font-size:13.5px;font-weight:500;color:#1B2D4F;margin-bottom:1px}
.ov-cbio{font-size:12px;color:#7889A4;line-height:1.45;margin-bottom:6px}
.ov-view-profile{font-size:11.5px;color:#2563EB;display:flex;align-items:center;gap:3px;margin-top:4px}
.techstack{display:flex;flex-wrap:wrap;gap:4px}
.ttag{font-size:10px;padding:2px 7px;border-radius:4px;background:#EEF3FA;border:1px solid rgba(59,130,246,.15);color:#7889A4}

/* ─ PROMPT ENGINE ─ */
.pe{padding:16px 18px;display:flex;flex-direction:column;gap:14px}
.pe-lbl{font-size:10px;font-weight:500;letter-spacing:1.6px;text-transform:uppercase;color:#B8C5D6;margin-bottom:7px}
.prompt-box{background:#F0F5FB;border:1px solid rgba(59,130,246,.12);border-radius:9px;padding:10px 12px;font-size:12.5px;color:#4A6080;line-height:1.7;font-style:italic}
.neg-box{background:rgba(239,68,68,.03);border:1px solid rgba(239,68,68,.1);border-radius:9px;padding:8px 12px;font-size:12px;color:rgba(185,28,28,.6);line-height:1.5;font-style:italic;margin-top:6px}
.desc-box{background:#F8F7FF;border:1px solid rgba(99,102,241,.12);border-radius:10px;padding:12px 14px;font-size:13px;color:#4A6080;line-height:1.75}
.copy-btn{width:100%;margin-top:8px;padding:9px;border-radius:8px;border:1.5px solid #2563EB;background:transparent;color:#2563EB;font-family:'Noto Sans JP',sans-serif;font-size:13px;font-weight:500;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .18s}
.copy-btn:hover{background:#2563EB;color:#fff}
.copy-btn.done{background:rgba(5,150,105,.06);border-color:#059669;color:#059669}
.param-row{margin-bottom:10px}
.param-head{display:flex;justify-content:space-between;margin-bottom:4px}
.pk{font-size:11px;color:#93A8C4}
.pv{font-size:11px;color:#4A6080;font-weight:500}
.pbar{height:3px;background:#E8EFF8;border-radius:100px;overflow:hidden}
.pbar-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,#2563EB,#6366F1)}
.steps-row{display:flex;gap:2px;flex-wrap:wrap}
.sdot{width:7px;height:7px;border-radius:2px;background:#E8EFF8}
.sdot.on{background:#6366F1}
.meta-g{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.meta-cell{background:#F0F5FB;border:1px solid rgba(59,130,246,.1);border-radius:8px;padding:8px 10px}
.mck{font-size:10px;color:#B8C5D6;text-transform:uppercase;letter-spacing:.7px;margin-bottom:2px}
.mcv{font-size:13px;font-weight:500;color:#1B2D4F}
.eng-strip{display:flex;gap:16px;padding-top:12px;border-top:1px solid rgba(59,130,246,.1)}
.eng-item{display:flex;flex-direction:column;gap:1px}
.eng-n{font-family:'Noto Serif JP',serif;font-size:18px;color:#1B2D4F;font-weight:300}
.eng-l{font-size:10.5px;color:#B8C5D6}
.empty-state{padding:80px 20px;text-align:center;color:#B8C5D6;font-size:14px}

/* ─ CREATOR PROFILE ─ */
.profile-page{min-height:100vh}
.profile-cover{height:180px;background:linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 50%,#DBEAFE 100%);position:relative}
.profile-cover-pattern{position:absolute;inset:0;opacity:.4;background-image:radial-gradient(circle at 20% 50%,rgba(99,102,241,.18) 0%,transparent 50%),radial-gradient(circle at 80% 20%,rgba(167,139,250,.18) 0%,transparent 50%)}
.profile-header{padding:0 32px 24px;background:#fff;border-bottom:1px solid rgba(59,130,246,.1);position:relative}
.profile-av-wrap{position:absolute;top:-44px;left:32px}
.profile-av{width:88px;height:88px;border-radius:20px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff;border:3px solid #fff;box-shadow:0 4px 16px rgba(37,99,235,.2)}
.profile-av-edit{position:absolute;bottom:-4px;right:-4px;width:22px;height:22px;border-radius:50%;background:#2563EB;border:2px solid #fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.profile-meta{padding-top:52px;display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.profile-name{font-family:'Noto Serif JP',serif;font-size:22px;color:#1B2D4F;font-weight:400;margin-bottom:3px}
.profile-handle{font-size:13px;color:#93A8C4;margin-bottom:8px;display:flex;align-items:center;gap:6px}
.profile-tagline{font-size:13.5px;color:#4A6080;line-height:1.65;max-width:480px}
.avail-badge{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:100px;background:rgba(5,150,105,.08);border:1px solid rgba(5,150,105,.2);font-size:11px;color:#059669;margin-top:8px}
.avail-dot{width:6px;height:6px;border-radius:50%;background:#059669}
.profile-actions{display:flex;gap:8px;flex-shrink:0}
.contact-btn{display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:9px;font-family:'Noto Sans JP',sans-serif;font-size:13px;font-weight:500;cursor:pointer;transition:all .18s;white-space:nowrap;text-decoration:none}
.contact-btn.primary{background:#2563EB;color:#fff;border:none}
.contact-btn.primary:hover{opacity:.85}
.contact-btn.secondary{background:transparent;color:#2563EB;border:1.5px solid rgba(37,99,235,.3)}
.contact-btn.secondary:hover{background:rgba(37,99,235,.06)}
.contact-btn.wechat{background:#07C160;color:#fff;border:none}
.contact-btn.wechat:hover{opacity:.85}

.profile-body{display:grid;grid-template-columns:280px 1fr;gap:24px;padding:24px 32px;max-width:1100px;margin:0 auto}
@media(max-width:780px){.profile-body{grid-template-columns:1fr}}

.profile-sidebar{}
.sidebar-card{background:#fff;border:1px solid rgba(59,130,246,.1);border-radius:14px;padding:20px;margin-bottom:16px}
.sidebar-card-title{font-size:11px;font-weight:500;letter-spacing:1.4px;text-transform:uppercase;color:#B8C5D6;margin-bottom:14px}
.contact-row{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:13px;color:#4A6080;text-decoration:none}
.contact-row:last-child{margin-bottom:0}
.contact-row:hover{color:#2563EB}
.contact-icon{width:30px;height:30px;border-radius:8px;background:#EEF3FA;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.loc-row{display:flex;align-items:center;gap:8px;font-size:13px;color:#7889A4;margin-bottom:8px}
.rate-box{background:#F0F5FB;border-radius:8px;padding:10px 12px;text-align:center}
.rate-label{font-size:10px;color:#93A8C4;text-transform:uppercase;letter-spacing:.8px;margin-bottom:3px}
.rate-value{font-family:'Noto Serif JP',serif;font-size:18px;color:#1B2D4F;font-weight:300}
.skill-tags{display:flex;flex-wrap:wrap;gap:5px}
.skill-tag{padding:4px 10px;border-radius:6px;background:#EEF3FA;border:1px solid rgba(59,130,246,.15);font-size:11.5px;color:#4A6080}

.profile-main{}
.section-title{font-family:'Noto Serif JP',serif;font-size:15px;color:#1B2D4F;font-weight:400;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid rgba(59,130,246,.1)}
.exp-list{display:flex;flex-direction:column;gap:0}
.exp-item{display:flex;gap:16px;padding:16px 0;border-bottom:1px solid rgba(59,130,246,.06)}
.exp-item:last-child{border-bottom:none}
.exp-dot-col{display:flex;flex-direction:column;align-items:center;padding-top:4px}
.exp-dot{width:10px;height:10px;border-radius:50%;background:#2563EB;border:2px solid #DBEAFE;flex-shrink:0}
.exp-line{width:1px;flex:1;background:rgba(59,130,246,.15);margin-top:6px}
.exp-content{}
.exp-role{font-size:14px;font-weight:500;color:#1B2D4F;margin-bottom:2px}
.exp-company{font-size:12.5px;color:#2563EB;margin-bottom:2px}
.exp-period{font-size:11.5px;color:#93A8C4;margin-bottom:6px}
.exp-desc{font-size:12.5px;color:#7889A4;line-height:1.65}
.profile-videos-grid{columns:3;column-gap:10px}
.profile-col-item{break-inside:avoid;margin-bottom:10px}
@media(max-width:600px){.profile-videos-grid{columns:2}}

/* ─ UPLOAD PAGE ─ */
.upload-page{max-width:680px;margin:0 auto;padding:32px 24px 60px}
.upload-title{font-family:'Noto Serif JP',serif;font-size:22px;color:#1B2D4F;font-weight:300;margin-bottom:4px}
.upload-sub{font-size:13px;color:#93A8C4;margin-bottom:28px;line-height:1.6}
.form-section{background:#fff;border:1px solid rgba(59,130,246,.1);border-radius:14px;padding:22px;margin-bottom:16px}
.form-section-title{font-size:11px;font-weight:500;letter-spacing:1.4px;text-transform:uppercase;color:#B8C5D6;margin-bottom:18px}
.form-row{margin-bottom:16px}
.form-row:last-child{margin-bottom:0}
.form-row.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.form-label{display:block;font-size:12px;color:#7889A4;margin-bottom:5px;letter-spacing:.2px}
.form-input{width:100%;padding:9px 12px;border-radius:8px;border:1px solid rgba(59,130,246,.18);background:#FAFCFF;color:#1B2D4F;font-family:'Noto Sans JP',sans-serif;font-size:13.5px;outline:none;transition:border-color .18s}
.form-input:focus{border-color:#2563EB;box-shadow:0 0 0 3px rgba(37,99,235,.08)}
.form-input::placeholder{color:#B8C5D6}
.form-textarea{width:100%;padding:9px 12px;border-radius:8px;border:1px solid rgba(59,130,246,.18);background:#FAFCFF;color:#1B2D4F;font-family:'Noto Sans JP',sans-serif;font-size:13px;outline:none;transition:border-color .18s;resize:vertical;min-height:80px;line-height:1.6}
.form-textarea:focus{border-color:#2563EB;box-shadow:0 0 0 3px rgba(37,99,235,.08)}
.upload-zone{border:1.5px dashed rgba(37,99,235,.25);border-radius:10px;padding:28px 20px;text-align:center;cursor:pointer;transition:all .18s;background:#F8FAFE}
.upload-zone:hover{border-color:#2563EB;background:#EEF3FA}
.upload-icon{width:40px;height:40px;border-radius:12px;background:#EEF3FA;display:flex;align-items:center;justify-content:center;margin:0 auto 10px}
.upload-zone-label{font-size:13.5px;color:#4A6080;margin-bottom:3px}
.upload-zone-sub{font-size:11.5px;color:#B8C5D6}
.upload-zone.has-file{border-color:#2563EB;background:rgba(37,99,235,.04)}
.file-preview{display:flex;align-items:center;gap:10px;padding:10px;background:#EEF3FA;border-radius:8px;font-size:12.5px;color:#4A6080}
.submit-row{margin-top:20px;display:flex;justify-content:flex-end;gap:10px}
.submit-btn{padding:10px 28px;border-radius:9px;border:none;background:#2563EB;color:#fff;font-family:'Noto Sans JP',sans-serif;font-size:14px;font-weight:500;cursor:pointer;transition:opacity .18s}
.submit-btn:hover{opacity:.85}
.submit-btn:disabled{opacity:.4;cursor:not-allowed}
.success-banner{background:rgba(5,150,105,.08);border:1px solid rgba(5,150,105,.2);border-radius:10px;padding:14px 18px;display:flex;align-items:center;gap:10px;font-size:13.5px;color:#059669;margin-bottom:20px}

/* ─ AUTH MOBILE ─ */
.auth-screen{width:100%;background:transparent}
.auth-phone{width:100%;background:transparent;display:flex;flex-direction:column}
.auth-inner{width:100%;max-width:560px;margin:0 auto;background:#fff;border-radius:20px;border:1px solid rgba(99,102,241,.1);box-shadow:0 4px 24px rgba(99,102,241,.07);overflow:hidden}
@media(max-width:640px){.auth-inner{border-radius:0;border-left:none;border-right:none;box-shadow:none}}
.auth-top{padding:32px 36px 0}
@media(max-width:640px){.auth-top{padding:24px 18px 0}}
.auth-brand{display:flex;align-items:center;gap:8px;margin-bottom:28px}
.auth-brand-mark{width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#6366F1,#A78BFA);display:flex;align-items:center;justify-content:center;font-size:16px}
.auth-brand-name{font-family:'Noto Serif JP',serif;font-size:17px;color:#1B2D4F;font-weight:400}
.auth-brand-name em{color:#6366F1;font-style:italic}
.auth-h1{font-family:'Noto Serif JP',serif;font-size:26px;font-weight:400;color:#1B2D4F;margin-bottom:6px}
.auth-hint{font-size:13.5px;color:#93A8C4;margin-bottom:0;line-height:1.6}
.auth-body{flex:1;padding:24px 36px 0}
.auth-footer{padding:24px 36px 36px;background:#fff}
@media(max-width:640px){.auth-body{padding:20px 18px 0}.auth-footer{padding:16px 18px 28px}}
.auth-error{background:rgba(239,68,68,.06);border:1px solid rgba(239,68,68,.18);border-radius:10px;padding:12px 14px;font-size:13px;color:#DC2626;margin-bottom:16px;display:flex;align-items:center;gap:8px}
.auth-field{margin-bottom:18px}
.auth-label{display:block;font-size:12px;font-weight:500;color:#7889A4;margin-bottom:6px;letter-spacing:.3px}
.auth-input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid rgba(99,102,241,.15);background:#FAFAFF;color:#1B2D4F;font-family:'Noto Sans JP',sans-serif;font-size:15px;outline:none;transition:all .18s;-webkit-appearance:none}
.auth-input:focus{border-color:#6366F1;background:#fff;box-shadow:0 0 0 3px rgba(99,102,241,.08)}
.auth-input::placeholder{color:#C4CEDC}
.auth-textarea{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid rgba(99,102,241,.15);background:#FAFAFF;color:#1B2D4F;font-family:'Noto Sans JP',sans-serif;font-size:14.5px;outline:none;transition:all .18s;resize:none;min-height:90px;line-height:1.7;-webkit-appearance:none}
.auth-textarea:focus{border-color:#6366F1;background:#fff;box-shadow:0 0 0 3px rgba(99,102,241,.08)}
.pwd-row{position:relative}
.pwd-eye{position:absolute;right:14px;top:50%;transform:translateY(-50%);border:none;background:none;color:#93A8C4;cursor:pointer;font-size:13px;font-family:'Noto Sans JP',sans-serif;padding:4px}
.auth-btn-primary{width:100%;padding:15px;border-radius:14px;border:none;background:linear-gradient(135deg,#6366F1,#818CF8);color:#fff;font-family:'Noto Sans JP',sans-serif;font-size:16px;font-weight:500;cursor:pointer;transition:opacity .18s;letter-spacing:.3px}
.auth-btn-primary:hover{opacity:.88}
.auth-btn-primary:disabled{opacity:.4;cursor:not-allowed}
.auth-btn-secondary{width:100%;padding:14px;border-radius:14px;border:1.5px solid rgba(99,102,241,.25);background:transparent;color:#6366F1;font-family:'Noto Sans JP',sans-serif;font-size:15px;font-weight:500;cursor:pointer;transition:all .18s;margin-top:10px}
.auth-btn-secondary:hover{background:rgba(99,102,241,.05)}
.auth-link-row{text-align:center;margin-top:16px;font-size:13.5px;color:#93A8C4}
.auth-link{color:#6366F1;cursor:pointer;font-weight:500}
.auth-divider{display:flex;align-items:center;gap:12px;margin:20px 0}
.auth-divider-line{flex:1;height:1px;background:rgba(99,102,241,.1)}
.auth-divider-txt{font-size:12px;color:#C4CEDC}
.step-header{margin-bottom:24px}
.step-dots{display:flex;gap:6px;margin-bottom:16px}
.sdot-item{height:4px;border-radius:100px;transition:all .3s}
.sdot-item.done{background:#6366F1;flex:1}
.sdot-item.active{background:#6366F1;flex:2}
.sdot-item.todo{background:#E8EFF8;flex:1}
.step-num{font-size:12px;color:#93A8C4;margin-bottom:4px}
.step-title{font-family:'Noto Serif JP',serif;font-size:22px;color:#1B2D4F;font-weight:400}
.step-sub{font-size:13px;color:#93A8C4;margin-top:3px;line-height:1.55}
.tag-grid{display:flex;flex-wrap:wrap;gap:8px}
.tag-pill{padding:8px 14px;border-radius:100px;border:1.5px solid rgba(99,102,241,.18);background:transparent;font-size:13px;color:#7889A4;cursor:pointer;transition:all .18s;font-family:'Noto Sans JP',sans-serif;-webkit-tap-highlight-color:transparent}
.tag-pill:active{transform:scale(.96)}
.tag-pill.on{background:#6366F1;border-color:#6366F1;color:#fff}
.color-row{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 14px}
.cswatch{width:36px;height:36px;border-radius:50%;cursor:pointer;transition:transform .15s;border:3px solid transparent;-webkit-tap-highlight-color:transparent}
.cswatch.on{border-color:#1B2D4F;transform:scale(1.1)}
.av-preview{display:flex;align-items:center;gap:12px;background:#F8F7FF;border-radius:12px;padding:12px 14px;margin-bottom:18px}
.av-circle{width:48px;height:48px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#fff;flex-shrink:0}
.av-nick{font-size:15px;font-weight:500;color:#1B2D4F}
.av-sub{font-size:12px;color:#93A8C4;margin-top:2px}
.exp-card{background:#F8F7FF;border:1.5px solid rgba(99,102,241,.1);border-radius:14px;padding:16px;margin-bottom:12px}
.exp-card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.exp-card-num{font-size:12px;color:#93A8C4;font-weight:500}
.exp-del-btn{width:28px;height:28px;border-radius:50%;border:1px solid rgba(239,68,68,.2);background:rgba(239,68,68,.04);color:#F87171;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;transition:all .18s}
.exp-del-btn:hover{background:rgba(239,68,68,.1);border-color:rgba(239,68,68,.4)}
.add-exp-btn{width:100%;padding:14px;border-radius:12px;border:1.5px dashed rgba(99,102,241,.25);background:transparent;color:#93A8C4;font-family:'Noto Sans JP',sans-serif;font-size:14px;cursor:pointer;transition:all .18s;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;-webkit-tap-highlight-color:transparent}
.add-exp-btn:active{background:rgba(99,102,241,.04)}
.reg-success{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 32px}
.reg-success-icon{font-size:64px;margin-bottom:20px}
.reg-success-title{font-family:'Noto Serif JP',serif;font-size:26px;color:#1B2D4F;font-weight:400;margin-bottom:10px}
.reg-success-sub{font-size:14px;color:#7889A4;line-height:1.8;margin-bottom:32px}
.reg-progress{width:100%;height:4px;background:#EEF3FA;border-radius:100px;overflow:hidden}
.reg-progress-fill{height:100%;background:linear-gradient(90deg,#6366F1,#A78BFA);animation:prog 2.4s linear forwards;border-radius:100px}
.user-badge{display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 12px 4px 4px;border-radius:100px;border:1px solid rgba(99,102,241,.15);background:#fff;transition:all .18s}
.user-badge:hover{border-color:rgba(99,102,241,.3)}
.user-badge-av{width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff}
.user-badge-name{font-size:12.5px;color:#4A6080;font-weight:500}

/* ─ DASHBOARD ─ */
.dashboard{display:flex;min-height:calc(100vh - 56px);background:transparent}
.dash-sidebar{width:220px;flex-shrink:0;padding:20px 12px;border-right:1px solid rgba(99,102,241,.1);background:rgba(255,255,255,.7);backdrop-filter:blur(8px)}
.dash-user-card{background:linear-gradient(135deg,#EDE9FE,#DBEAFE);border-radius:14px;padding:16px;margin-bottom:20px;text-align:center}
.dash-user-av{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#fff;margin:0 auto 8px}
.dash-user-name{font-size:14px;font-weight:600;color:#1B2D4F;margin-bottom:2px}
.dash-user-handle{font-size:11.5px;color:#7889A4}
.dash-nav{display:flex;flex-direction:column;gap:2px}
.dash-nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;font-size:13.5px;color:#7889A4;transition:all .18s;border:none;background:transparent;font-family:"Noto Sans JP",sans-serif;width:100%;text-align:left}
.dash-nav-item:hover{background:#F0EEF8;color:#6366F1}
.dash-nav-item.on{background:#6366F1;color:#fff;font-weight:500}
.dash-nav-item.on svg{color:#fff}
.dash-nav-sep{height:1px;background:rgba(99,102,241,.1);margin:8px 0}
.dash-main{flex:1;min-width:0;padding:24px;overflow-y:auto}
/* Mobile sidebar → top tabs */
@media(max-width:640px){
  .dashboard{flex-direction:column}
  .dash-sidebar{width:100%;border-right:none;border-bottom:1px solid rgba(99,102,241,.1);padding:10px 10px 0;background:rgba(255,255,255,.95)}
  .dash-user-card{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;margin-bottom:10px}
  .dash-user-av{width:36px;height:36px;font-size:14px;margin:0;flex-shrink:0;border-radius:10px}
  .dash-user-name{font-size:13px;margin-bottom:0}
  .dash-nav{flex-direction:row;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;gap:4px}
  .dash-nav::-webkit-scrollbar{display:none}
  .dash-nav-sep{display:none}
  .dash-nav-item{padding:8px 14px;border-radius:8px 8px 0 0;font-size:12.5px;white-space:nowrap;flex-direction:column;gap:2px;align-items:center;min-width:64px;justify-content:center}
  .dash-main{padding:16px}
}
/* Stats grid */
.dash-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px}
@media(max-width:640px){.dash-stats{grid-template-columns:repeat(2,1fr)}}
.stat-card{background:#fff;border:1px solid rgba(99,102,241,.1);border-radius:14px;padding:18px 16px}
.stat-card-val{font-family:"Noto Serif JP",serif;font-size:26px;font-weight:300;color:#1B2D4F;margin-bottom:4px}
.stat-card-lbl{font-size:11.5px;color:#93A8C4}
.stat-card-icon{font-size:20px;margin-bottom:8px}
/* Section headers */
.dash-section-title{font-family:"Noto Serif JP",serif;font-size:17px;color:#1B2D4F;font-weight:400;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid rgba(99,102,241,.08)}
/* Edit profile */
.edit-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media(max-width:640px){.edit-grid{grid-template-columns:1fr}}
.edit-section{background:#fff;border:1px solid rgba(99,102,241,.1);border-radius:14px;padding:20px;margin-bottom:16px}
.edit-section-title{font-size:11px;font-weight:500;letter-spacing:1.4px;text-transform:uppercase;color:#B8C5D6;margin-bottom:16px}
.save-btn{padding:12px 32px;border-radius:10px;border:none;background:linear-gradient(135deg,#6366F1,#818CF8);color:#fff;font-family:"Noto Sans JP",sans-serif;font-size:14px;font-weight:500;cursor:pointer;transition:opacity .18s}
.save-btn:hover{opacity:.85}
.save-success{display:flex;align-items:center;gap:8px;padding:12px 16px;background:rgba(5,150,105,.08);border:1px solid rgba(5,150,105,.2);border-radius:10px;font-size:13.5px;color:#059669;margin-bottom:16px}
/* My posts grid */
.my-posts-grid{columns:3;column-gap:12px}
@media(max-width:700px){.my-posts-grid{columns:2}}
@media(max-width:400px){.my-posts-grid{columns:1}}
.my-post-wrap{break-inside:avoid;margin-bottom:12px;position:relative}
.my-post-actions{position:absolute;top:8px;right:8px;display:flex;gap:5px;opacity:0;transition:opacity .2s;z-index:3}
.my-post-wrap:hover .my-post-actions{opacity:1}
.post-action-btn{width:28px;height:28px;border-radius:7px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);font-size:12px}
/* Quick upload card */
.quick-upload{background:linear-gradient(135deg,#EDE9FE,#DBEAFE);border-radius:14px;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:16px;cursor:pointer;transition:opacity .18s}
.quick-upload:hover{opacity:.88}


/* ─ CONTENT TYPE CARDS ─ */
.card-type-badge{position:absolute;top:8px;left:8px;padding:2.5px 8px;border-radius:5px;font-size:10px;font-weight:600;letter-spacing:.5px;backdrop-filter:blur(8px);background:rgba(0,0,0,.35);color:#fff;z-index:2}
/* Text card */
.vcard-text-bg{width:100%;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 18px;min-height:180px;overflow:hidden}
.vcard-text-overlay{position:absolute;inset:0;opacity:.18;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0px,rgba(255,255,255,.08) 1px,transparent 1px,transparent 12px)}
.vcard-text-content{font-family:'Noto Serif JP',serif;font-size:15px;color:#fff;line-height:1.8;text-align:center;position:relative;z-index:1;font-weight:300;text-shadow:0 1px 4px rgba(0,0,0,.25)}
.vcard-text-tag{position:relative;z-index:1;margin-top:12px;display:flex;gap:5px;flex-wrap:wrap;justify-content:center}
.vcard-text-tag span{padding:2px 8px;border-radius:100px;background:rgba(255,255,255,.18);font-size:10.5px;color:rgba(255,255,255,.9)}
/* Image multi indicator */
.img-count{position:absolute;bottom:8px;right:8px;background:rgba(0,0,0,.55);color:#fff;padding:3px 9px;border-radius:100px;font-size:11px;display:flex;align-items:center;gap:4px;backdrop-filter:blur(6px)}
.img-dots{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:4px}
.img-dot{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.5)}
.img-dot.on{background:#fff;width:14px;border-radius:3px}
/* Upload type selector */
.type-tabs{display:flex;gap:0;background:#F0EEF8;border-radius:12px;padding:3px;margin-bottom:20px}
.type-tab{flex:1;padding:9px 8px;border-radius:9px;border:none;background:transparent;font-family:'Noto Sans JP',sans-serif;font-size:13px;color:#7889A4;cursor:pointer;transition:all .18s;display:flex;align-items:center;justify-content:center;gap:5px}
.type-tab.on{background:#fff;color:#6366F1;font-weight:500;box-shadow:0 1px 4px rgba(99,102,241,.15)}


/* ══════════════════════════════════════════════════
   MOBILE  max-width: 640px
══════════════════════════════════════════════════ */
@media(max-width:640px){

  /* Platform background */
  .platform{background-size:20px 20px}

  /* ─ Header ─ */
  .hdr{padding:10px 14px;gap:8px}
  .hdr-stat{display:none}
  .logo-sub{display:none}
  .logo-mark{width:24px;height:24px;font-size:13px}
  .logo-text span:first-child{font-size:16px}
  .btn-outline{padding:6px 12px;font-size:12px}
  .btn-solid{padding:6px 12px;font-size:12px}
  .back-btn{padding:4px 6px;font-size:12px}
  .user-badge-name{display:none}
  .user-badge{padding:4px}

  /* ─ Controls bar ─ */
  .ctrl{padding:9px 12px;gap:5px}
  .pill{padding:5px 12px;font-size:11.5px}

  /* ─ Collection grid ─ */
  .collection{columns:2;column-gap:8px;padding:10px 10px 80px}
  .vcard-thumb{aspect-ratio:3/4}
  .ctitle{font-size:12px}
  .cstats{gap:6px}
  .cinfo{padding:8px 10px 10px}

  /* ─ Overlay: full-screen vertical stack ─ */
  .ov-bg{padding:0}
  .ov-panel{flex-direction:column;max-width:100%;width:100%;height:100vh;height:100dvh;border-radius:0;border:none;box-shadow:none}
  .ov-left{flex:none;height:46vw;min-height:220px;max-height:45vh}
  .ov-right{width:100%;flex:1;border-left:none;border-top:1px solid rgba(59,130,246,.1)}
  .ov-live{bottom:10px;left:10px;padding:4px 9px;font-size:10px}
  .ovh{padding:14px 14px 10px}
  .ovh-title{font-size:14px}
  .ov-creator-card{padding:12px 14px}
  .pe{padding:12px 14px;gap:12px}
  .meta-g{grid-template-columns:repeat(4,1fr)}
  .meta-cell{padding:7px 8px}
  .mck{font-size:9px}
  .mcv{font-size:12px}
  .eng-strip{gap:12px}
  .eng-n{font-size:16px}

  /* ─ Creator profile ─ */
  .profile-cover{height:120px}
  .profile-header{padding:0 14px 18px}
  .profile-av-wrap{top:-38px;left:14px}
  .profile-av{width:72px;height:72px;border-radius:16px;font-size:22px}
  .profile-meta{padding-top:42px;flex-direction:column;gap:14px}
  .profile-name{font-size:18px}
  .profile-tagline{max-width:100%;font-size:13px}
  .profile-actions{width:100%;flex-direction:row;flex-wrap:wrap}
  .contact-btn{flex:1;justify-content:center;padding:9px 12px;font-size:12.5px}
  .profile-body{grid-template-columns:1fr;padding:14px;gap:16px}
  .profile-sidebar{order:2}
  .profile-main{order:1}
  .sidebar-card{padding:16px;margin-bottom:12px}
  .exp-item{gap:12px;padding:12px 0}
  .profile-videos-grid{grid-template-columns:repeat(2,1fr);gap:8px}

  /* ─ Upload page ─ */
  .upload-page{padding:16px 12px 80px}
  .upload-title{font-size:18px}
  .form-row.two{grid-template-columns:1fr}
  .form-section{padding:16px}
  .submit-row{flex-direction:column}
  .submit-btn{width:100%;padding:13px}
  .btn-outline{width:100%}
  .upload-zone{padding:20px 16px}

  /* ─ Auth screens ─ */
  .auth-inner{border-radius:0;border-left:none;border-right:none;box-shadow:none}
  .auth-h1{font-size:22px}
  .auth-input{font-size:16px;padding:13px 14px} /* 16px prevents zoom on iOS */
  .auth-textarea{font-size:16px}
  .tag-grid{gap:6px}
  .tag-pill{padding:7px 13px;font-size:13px}
  .color-row{gap:8px}
  .cswatch{width:34px;height:34px}
  .exp-card{padding:14px}
  .exp-card-top{margin-bottom:10px}
  .auth-btn-primary{padding:16px;font-size:15px;border-radius:14px}
  .auth-btn-secondary{padding:14px;font-size:14px;border-radius:14px}

  /* ─ Misc ─ */
  .section-title{font-size:14px}
  .empty-state{padding:60px 16px}
}

/* ── Extra small (iPhone SE 375px) ─ */
@media(max-width:390px){
  .collection{grid-template-columns:repeat(2,1fr);gap:6px;padding:8px 8px 80px}
  .ctitle{font-size:11.5px}
  .contact-btn{font-size:11.5px;padding:8px 8px}
  .ov-left{height:40vw}
}

/* ── Safe area (iPhone notch) ─ */
@supports(padding-top:env(safe-area-inset-top)){
  .hdr{padding-top:max(10px,env(safe-area-inset-top))}
  .auth-footer{padding-bottom:max(28px,calc(env(safe-area-inset-bottom)+16px))}
}

/* ═ HEADER NAV + 私信入口 ═ */
.nav-link{padding:6px 13px;border-radius:8px;border:none;background:transparent;color:#7889A4;font-family:'Noto Sans JP',sans-serif;font-size:13px;font-weight:500;cursor:pointer;transition:all .18s;white-space:nowrap;display:inline-flex;align-items:center}
.nav-link:hover{color:#2563EB;background:rgba(37,99,235,.06)}
.nav-link.on{color:#2563EB;background:rgba(37,99,235,.08)}
.msg-icon-btn{position:relative;width:34px;height:34px;border-radius:9px;border:1px solid rgba(37,99,235,.2);background:#fff;color:#2563EB;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s;flex-shrink:0}
.msg-icon-btn:hover{background:#EEF3FA}
.msg-dot{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;padding:0 4px;border-radius:100px;background:#EF4444;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #fff}

/* ═ MESSAGE MODAL ═ */
.msg-modal{display:flex;flex-direction:column;width:100%;max-width:480px;height:70vh;max-height:600px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 32px 80px rgba(15,30,80,.25);animation:panelin .28s cubic-bezier(.34,1.56,.64,1)}
.msg-modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid rgba(59,130,246,.1);background:#FAFCFF;flex-shrink:0}
.msg-av{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:#fff;flex-shrink:0}
.msg-thread{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#F5F7FC;min-height:0}
.msg-empty{margin:auto;text-align:center;color:#B8C5D6;font-size:13px;line-height:1.8;max-width:240px}
.bubble-row{display:flex}
.bubble-row.me{justify-content:flex-end}
.bubble-row.peer{justify-content:flex-start}
.bubble{max-width:78%;padding:9px 13px;border-radius:14px;font-size:13px;line-height:1.6}
.bubble.me{background:linear-gradient(135deg,#6366F1,#818CF8);color:#fff;border-bottom-right-radius:4px}
.bubble.peer{background:#fff;color:#1B2D4F;border:1px solid rgba(59,130,246,.12);border-bottom-left-radius:4px}
.bubble-ts{font-size:10px;margin-top:4px;opacity:.6}
.msg-compose{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(59,130,246,.1);background:#fff;align-items:flex-end;flex-shrink:0}
.msg-input{flex:1;padding:9px 12px;border-radius:10px;border:1px solid rgba(59,130,246,.18);background:#FAFCFF;font-family:'Noto Sans JP',sans-serif;font-size:13px;resize:none;min-height:42px;max-height:120px;outline:none;line-height:1.5;color:#1B2D4F}
.msg-input:focus{border-color:#2563EB}
.msg-send{flex-shrink:0;padding:0 16px;height:42px;border-radius:10px;border:none;background:#2563EB;color:#fff;font-family:'Noto Sans JP',sans-serif;font-size:13px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:6px;transition:opacity .18s}
.msg-send:hover{opacity:.88}

/* ═ DEMAND SQUARE 需求广场 ═ */
.demand-page{max-width:1080px;margin:0 auto;padding:24px 24px 60px}
.demand-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}
.demand-h1{font-family:'Noto Serif JP',serif;font-size:22px;color:#1B2D4F;font-weight:400}
.demand-sub{font-size:13px;color:#93A8C4;margin-top:3px;line-height:1.6}
.demand-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:20px}
@media(max-width:760px){.demand-grid{grid-template-columns:1fr}}
.demand-card{background:#fff;border:1px solid rgba(99,102,241,.12);border-radius:16px;padding:18px;cursor:pointer;transition:all .2s;display:flex;flex-direction:column;gap:10px}
.demand-card:hover{transform:translateY(-3px);box-shadow:0 14px 36px rgba(99,102,241,.12);border-color:rgba(99,102,241,.28)}
.brand-chip{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#7889A4}
.brand-dot{width:22px;height:22px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0}
.demand-title{font-size:15px;font-weight:600;color:#1B2D4F;line-height:1.5}
.demand-meta-row{display:flex;flex-wrap:wrap;gap:14px;font-size:12.5px;color:#4A6080}
.demand-meta-row .mi{display:flex;align-items:center;gap:5px}
.demand-tags{display:flex;flex-wrap:wrap;gap:5px}
.dtag{padding:3px 9px;border-radius:100px;background:#EEF3FA;border:1px solid rgba(59,130,246,.15);font-size:11px;color:#4A6080}
.dtag.model{background:rgba(99,102,241,.08);border-color:rgba(99,102,241,.18);color:#6366F1}
.demand-card-foot{display:flex;align-items:center;justify-content:space-between;margin-top:2px;padding-top:12px;border-top:1px solid rgba(59,130,246,.08)}
.bids-count{font-size:12px;color:#93A8C4;display:flex;align-items:center;gap:5px}
.demand-status{font-size:11px;padding:3px 10px;border-radius:100px;font-weight:500}
.demand-status.open{background:rgba(16,185,129,.1);color:#059669}
.demand-status.closed{background:#F0EEF8;color:#93A8C4}

/* ═ DEMAND DETAIL ═ */
.demand-detail{max-width:760px;margin:0 auto;padding:20px 24px 60px}
.detail-card{background:#fff;border:1px solid rgba(99,102,241,.12);border-radius:16px;padding:24px;margin-bottom:16px}
.detail-budget{font-family:'Noto Serif JP',serif;font-size:22px;color:#1B2D4F;font-weight:300}
.detail-desc{font-size:13.5px;color:#4A6080;line-height:1.85;white-space:pre-wrap}
.bid-card{display:flex;gap:12px;padding:16px 0;border-bottom:1px solid rgba(59,130,246,.08)}
.bid-card:last-child{border-bottom:none}
.bid-av{width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:#fff;flex-shrink:0}
.bid-amount{font-size:15px;font-weight:600;color:#059669}
.bid-msg{font-size:13px;color:#4A6080;line-height:1.7;margin-top:5px}
.bid-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
@media(max-width:560px){.bid-form-grid{grid-template-columns:1fr}}

/* ═ INBOX (dashboard 私信) ═ */
.inbox{display:flex;height:560px;border:1px solid rgba(99,102,241,.12);border-radius:14px;overflow:hidden;background:#fff}
.inbox-list{width:240px;flex-shrink:0;border-right:1px solid rgba(59,130,246,.1);overflow-y:auto}
.inbox-item{display:flex;gap:10px;padding:14px;cursor:pointer;border-bottom:1px solid rgba(59,130,246,.06);transition:background .15s;align-items:center}
.inbox-item:hover{background:#F8FAFE}
.inbox-item.on{background:#EEF3FA}
.inbox-name{font-size:13px;font-weight:600;color:#1B2D4F;display:flex;align-items:center;justify-content:space-between;gap:6px}
.inbox-last{font-size:11.5px;color:#93A8C4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px}
.inbox-panel{flex:1;display:flex;flex-direction:column;min-width:0}
.inbox-empty{margin:auto;color:#B8C5D6;font-size:13px}
@media(max-width:640px){.inbox{height:auto;flex-direction:column}.inbox-list{width:100%;max-height:140px;border-right:none;border-bottom:1px solid rgba(59,130,246,.1);display:flex;overflow-x:auto}.inbox-item{min-width:170px;border-bottom:none}.inbox-panel{min-height:420px}}
.nav-badge{margin-left:auto;min-width:18px;height:18px;padding:0 5px;border-radius:100px;background:#EF4444;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center}
@media(max-width:640px){.dash-nav-item .nav-badge{position:absolute;top:3px;right:6px;margin:0}}

`;

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const MODEL_STYLE = {
  Kling:       { bg: "#0891B2", text: "#fff" },
  Seedance:    { bg: "#F59E0B", text: "#fff" },
  Veo:         { bg: "#4285F4", text: "#fff" },
  Runway:      { bg: "#7C3AED", text: "#fff" },
  Sora:        { bg: "#111827", text: "#fff" },
  Luma:        { bg: "#059669", text: "#fff" },
  Pika:        { bg: "#DB2777", text: "#fff" },
  Hailuo:      { bg: "#EA580C", text: "#fff" },
  Wan:         { bg: "#DC2626", text: "#fff" },
  HunyuanVideo:{ bg: "#0369A1", text: "#fff" },
  CogVideoX:   { bg: "#6D28D9", text: "#fff" },
  Mochi:       { bg: "#0F766E", text: "#fff" },
};

// ─── CREATOR PROFILES ────────────────────────────────────────────────────────
const CREATORS = {
  flux_dreamer: {
    name: "Alex Chen",
    username: "flux_dreamer",
    initials: "AC",
    color: "#6366F1",
    tagline: "Generative artist exploring the boundary between algorithm and emotion",
    bio: "I use diffusion models as a paintbrush. My work has been exhibited in Berlin, Tokyo, and online. Available for commercial commissions, brand campaigns, and gallery projects.",
    location: "Berlin, Germany",
    availability: "Open to projects",
    rate: "$200–400 /min",
    contact: {
      email: "alex@fluxdreamer.art",
      wechat: "fluxdreamer_art",
      linkedin: "linkedin.com/in/alexchen",
      website: "fluxdreamer.art",
    },
    tech_stack: ["Seedance 2.0", "ComfyUI", "ControlNet", "AnimateDiff", "Stable Diffusion XL"],
    experience: [
      { role: "AI Visual Artist", company: "Freelance", period: "2023 — Present", desc: "Generative video commissions for luxury brands, galleries, and music labels worldwide." },
      { role: "Creative Technologist", company: "Berlin Digital Arts Collective", period: "2021 — 2023", desc: "Interactive installations for international exhibitions. Created real-time generative systems for live events." },
      { role: "Senior Motion Designer", company: "Siemens Design Studio", period: "2019 — 2021", desc: "Brand motion graphics, product visualizations, and annual report animations." },
    ],
  },
  runway_vfx: {
    name: "Sarah Nakamura",
    username: "runway_vfx",
    initials: "SN",
    color: "#2563EB",
    tagline: "VFX director repurposing cinematic tools for the synthetic media era",
    bio: "15 years in Hollywood VFX, now building the future of AI-generated film. I specialize in photorealistic environments, creature work, and cinematic compositing using generative models.",
    location: "Los Angeles, CA",
    availability: "Open to projects",
    rate: "$300–600 /min",
    contact: {
      email: "sarah@runwayvfx.com",
      wechat: "sarah_nakamura_vfx",
      linkedin: "linkedin.com/in/sarahnakamura",
      website: "runwayvfx.com",
    },
    tech_stack: ["Veo 3", "Veo 3 Turbo", "After Effects", "Topaz AI", "Nuke"],
    experience: [
      { role: "VFX Director", company: "Freelance / Own Studio", period: "2022 — Present", desc: "AI-integrated VFX pipeline for film studios, streaming platforms, and advertising agencies." },
      { role: "Lead VFX Artist", company: "Industrial Light & Magic", period: "2017 — 2022", desc: "Led teams of 8–12 artists on major studio productions. Pioneered AI-assisted rotoscoping workflows." },
      { role: "Compositor", company: "Framestore LA", period: "2013 — 2017", desc: "Feature film compositing for blockbuster productions." },
    ],
  },
  kling_studio: {
    name: "Jinho Park",
    username: "kling_studio",
    initials: "JP",
    color: "#0891B2",
    tagline: "Motion design studio pushing the limits of AI video generation",
    bio: "Seoul-based motion design studio specializing in documentary-style AI video. My work bridges traditional cinematography aesthetics with cutting-edge generative models. Clients include Samsung, Hyundai, and K-pop labels.",
    location: "Seoul, South Korea",
    availability: "Limited availability",
    rate: "$150–280 /min",
    contact: {
      email: "hello@klingstudio.kr",
      wechat: "kling_studio_kr",
      linkedin: "linkedin.com/in/jinhopark",
      website: "klingstudio.kr",
    },
    tech_stack: ["Kling 2.0", "Kling 1.6", "DaVinci Resolve", "Stable Diffusion XL", "Luma Dream Machine"],
    experience: [
      { role: "Founder & Creative Director", company: "Kling Studio", period: "2023 — Present", desc: "Full-service AI video production studio. 40+ brand campaigns delivered in 18 months." },
      { role: "Motion Design Lead", company: "Samsung Electronics", period: "2020 — 2023", desc: "Led global campaign motion graphics for Galaxy product launches across 60+ markets." },
      { role: "Motion Designer", company: "STUDIO DAILY", period: "2017 — 2020", desc: "Music video and commercial motion design for major Korean entertainment companies." },
    ],
  },
};

// ─── VIDEOS ───────────────────────────────────────────────────────────────────
const VIDEOS = [
  { id:"v1",description:"用 Seedance 2.0 生成的花卉绽放序列。重点在于极慢速度下生物发光质感的表现，从黑暗背景中逐渐浮现，配合变形镜头晕染，营造出宇宙级别的宁静感。适合品牌 intro 或冥想类内容。",h:600,imgSeed:"aiv1",title:"Neon Bloom Sequence",model_type:"Seedance",trending_score:847,cxScore:2.4,tsDay:0,creatorKey:"flux_dreamer",engagement:{likes:342,views:8420,prompt_copies:127},prompt_data:{prompt:"cinematic neon bloom, bioluminescent flowers unfurling in extreme slow motion, dark void background, anamorphic lens flare, f1.4 depth of field",negative:"blurry, distorted, compression artifacts",seed:4829374,sampler:"DPM++ 2M Karras",steps:35,cfg_scale:7.5},metadata:{model:"Seedance 2.0",fps:24,duration:6,resolution:"1080×1920"}},
  { id:"v2",description:"液态铬球变形为人体剪影的无缝循环。运用三点布光精确控制高光，使金属质感在流动中保持真实。已被多个科技品牌用作产品发布背景素材。",h:480,imgSeed:"aiv2",title:"Liquid Chrome Morph",model_type:"Veo",trending_score:1203,cxScore:1.8,tsDay:1,creatorKey:"runway_vfx",engagement:{likes:891,views:14200,prompt_copies:203},prompt_data:{prompt:"liquid chrome sphere morphing into abstract human silhouette, seamless loop, studio three-point lighting, ultra slow motion, photorealistic",negative:"noise, grain, low resolution, artifacts",seed:2847183,sampler:"DDIM",steps:25,cfg_scale:8.0},metadata:{model:"Veo 3",fps:30,duration:4,resolution:"1920×1080"}},
  { id:"v3",description:"金色黄昏下沙丘表面的风吹纹路，近似无人机低空后退拍摄效果。Kling 1.6 在自然场景的细节还原上表现超出预期，沙粒颗粒感肉眼可辨。",h:540,imgSeed:"aiv3",title:"Desert Wind Drift",model_type:"Kling",trending_score:412,cxScore:1.2,tsDay:2,creatorKey:"kling_studio",engagement:{likes:156,views:3200,prompt_copies:44},prompt_data:{prompt:"desert sand dunes at golden hour, wind ripples across surface, cinematic drone shot pulling back slowly, hyperreal detail",negative:"people, vehicles, buildings, overexposed sky",seed:9921847,sampler:"Euler a",steps:20,cfg_scale:6.5},metadata:{model:"Kling 1.6",fps:24,duration:8,resolution:"2560×1440"}},
  { id:"v4",description:"神经网络突触激发的可视化演绎。以深空作为背景，让每个粒子级联看起来像星系在互相呼应。这是我目前生成参数最复杂的一条视频，步数45、CFG 9.0。",h:420,imgSeed:"aiv4",title:"Neural Drift Particles",model_type:"Seedance",trending_score:634,cxScore:2.8,tsDay:0,creatorKey:"flux_dreamer",engagement:{likes:478,views:9100,prompt_copies:312},prompt_data:{prompt:"neural network visualization, glowing synaptic particles firing in cascade formation, deep space background, photorealistic render, ultra HD",negative:"cartoon, anime, flat illustration, 2D",seed:1047382,sampler:"DPM++ 2S a Karras",steps:45,cfg_scale:9.0},metadata:{model:"Seedance 2.0",fps:24,duration:5,resolution:"1080×1920"}},
  { id:"v5",description:"沉没在海底的哥特教堂。这个创意来自一个梦，试图将人类最宏伟的建筑与最神秘的海洋环境相融合。发光海洋生物穿过彩窗的画面是整条视频的高光时刻。",h:600,imgSeed:"aiv5",title:"Underwater Cathedral",model_type:"Veo",trending_score:2891,cxScore:2.1,tsDay:1,creatorKey:"runway_vfx",engagement:{likes:2103,views:41000,prompt_copies:847},prompt_data:{prompt:"abandoned Gothic cathedral completely submerged underwater, bioluminescent sea life drifting through stained glass windows, god rays through murky water",negative:"divers, scuba gear, unrealistic scale, cartoon look",seed:7382910,sampler:"DDIM",steps:30,cfg_scale:7.0},metadata:{model:"Veo 3 Turbo",fps:24,duration:10,resolution:"1920×1080"}},
  { id:"v6",description:"熔融金属缓缓流过黑曜石表面的微距记录。60fps 配合极慢时速让每一滴金属都有重量感。适合奢侈品、珠宝类品牌的产品视频。",h:500,imgSeed:"aiv6",title:"Molten Gold Flow",model_type:"Kling",trending_score:567,cxScore:1.5,tsDay:3,creatorKey:"kling_studio",engagement:{likes:234,views:5600,prompt_copies:78},prompt_data:{prompt:"molten gold liquid flowing slowly over dark obsidian surface, macro lens, extreme slow motion, glowing embers, forge atmosphere",negative:"solid state, cold color palette, plastic look",seed:5528103,sampler:"Euler a",steps:20,cfg_scale:7.0},metadata:{model:"Kling 1.6",fps:60,duration:6,resolution:"1920×1080"}},
  { id:"v7",description:"量子门户在古老森林中缓缓成形。晨光穿透薄雾的体积感是重点，强调真实物理感而非科幻特效感。这条视频用于游戏「失落之地」的宣传预告。",h:460,imgSeed:"aiv7",title:"Quantum Fog Portal",model_type:"Seedance",trending_score:921,cxScore:2.6,tsDay:2,creatorKey:"flux_dreamer",engagement:{likes:612,views:11400,prompt_copies:221},prompt_data:{prompt:"quantum portal materializing in ancient misty forest, ethereal light vortex, particles streaming inward, photorealistic volumetric fog, dawn golden hour",negative:"sci-fi cliches, neon colors, cartoon, HDR overdone",seed:3847291,sampler:"DPM++ 2M Karras",steps:40,cfg_scale:8.5},metadata:{model:"Seedance 2.0",fps:24,duration:7,resolution:"1080×1920"}},
  { id:"v8",description:"超微距蜘蛛网上的雨滴，1000fps 效果模拟。每颗水滴都折射出背景的彩虹散景。需要精确控制背景纯净度，花了7次迭代才达到现在的效果。",h:580,imgSeed:"aiv8",title:"Macro Rain Symphony",model_type:"Veo",trending_score:1456,cxScore:1.6,tsDay:1,creatorKey:"runway_vfx",engagement:{likes:1102,views:19800,prompt_copies:334},prompt_data:{prompt:"extreme macro rain drops falling on spider web, 1000fps slow motion, each drop refracts rainbow bokeh, perfectly dark background",negative:"wide shot, dry environment, bright background",seed:6182930,sampler:"DDIM",steps:28,cfg_scale:7.5},metadata:{model:"Veo 3",fps:30,duration:8,resolution:"1920×1080"}},
  { id:"v9",description:"冰岛冰湖上的北极光延时。湖面如镜，光带倒影对称分布，星轨形成弧线。Kling 2.0 对天文场景的理解已经达到了相当高的水准，几乎不需要后期修色。",h:520,imgSeed:"aiv9",title:"Aurora Circuit",model_type:"Kling",trending_score:738,cxScore:1.9,tsDay:4,creatorKey:"kling_studio",engagement:{likes:389,views:7200,prompt_copies:112},prompt_data:{prompt:"Northern Lights aurora borealis over frozen lake Iceland, perfect mirror reflection in ice, dramatic time lapse, vivid green and purple ribbons",negative:"artificial lights, buildings, people, light pollution",seed:8817362,sampler:"Euler a",steps:22,cfg_scale:6.0},metadata:{model:"Kling 2.0",fps:24,duration:12,resolution:"3840×2160"}},
  { id:"v10",description:"曼德布罗特分形建筑的无限缩放。混凝土野兽派与有机分形几何的视觉融合是我长期探索的主题。下午暖光和漂浮的尘埃粒子让整体感觉有了「呼吸感」。",h:440,imgSeed:"aiv10",title:"Fractal Architecture Zoom",model_type:"Seedance",trending_score:445,cxScore:2.2,tsDay:3,creatorKey:"flux_dreamer",engagement:{likes:267,views:5400,prompt_copies:189},prompt_data:{prompt:"infinite zoom into Mandelbrot fractal architecture, brutalist concrete merging with organic fractal geometry, warm afternoon light, dust motes",negative:"2D flat colors, cartoon, comic book",seed:2938471,sampler:"DPM++ 2M Karras",steps:38,cfg_scale:8.0},metadata:{model:"Seedance 2.0",fps:24,duration:6,resolution:"1080×1920"}},
  { id:"v11",description:"深海午夜中的发光水母群。8K 精度下每一次缓慢摆动都会留下蓝光尾迹，尺度感接近宇宙级别。这条是我迄今为止传播最广的作品，已被三家纪录片公司授权使用。",h:600,imgSeed:"aiv11",title:"Oceanic Memory Bloom",model_type:"Veo",trending_score:3241,cxScore:2.0,tsDay:0,creatorKey:"runway_vfx",engagement:{likes:2780,views:55000,prompt_copies:1102},prompt_data:{prompt:"bioluminescent jellyfish bloom in midnight deep ocean, 8K, each slow movement leaves trailing blue light ribbons, cosmic scale feeling",negative:"aquarium, visible tank walls, unnatural lighting",seed:9473820,sampler:"DDIM",steps:32,cfg_scale:7.2},metadata:{model:"Veo 3",fps:30,duration:9,resolution:"3840×2160"}},
  { id:"v12",description:"火山喷发与闪电风暴同时发生的极端自然场景。熔岩河流入海的蒸汽爆炸是本条最难控制的元素。Kling 2.0 在极端气象场景的物理真实性方面已经领先其他模型至少一个身位。",h:480,imgSeed:"aiv12",title:"Volcanic Storm",model_type:"Kling",trending_score:1829,cxScore:1.7,tsDay:2,creatorKey:"kling_studio",engagement:{likes:1456,views:28400,prompt_copies:423},prompt_data:{prompt:"erupting volcano simultaneous lightning storm at night, lava rivers flowing to meet ocean, steam explosions backlit, BBC nature documentary quality",negative:"people, cities, CGI plastic look",seed:4829203,sampler:"Euler a",steps:25,cfg_scale:7.0},metadata:{model:"Kling 2.0",fps:30,duration:10,resolution:"3840×2160"}},

  // ── Text posts ──
  { id:"t1", content_type:"text",
    title:"AI 视频创作的底层逻辑",
    description:"每个人都在讨论模型参数，但真正决定质量的是你对「光」的理解。无论是 Kling 还是 Seedance，光源方向、光质软硬、环境反射——这些才是把 AI 视频从「可以用」变成「真的好」的关键。",
    text_bg:"linear-gradient(135deg,#1e1b4b,#312e81,#4338ca)",
    tags:["创作思考","光影","经验分享"],
    trending_score:1203, tsDay:0,
    creatorKey:"flux_dreamer",
    engagement:{likes:892,views:12400,prompt_copies:0},
    prompt_data:{prompt:"",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
  { id:"t2", content_type:"text",
    title:"Kling 2.0 vs Seedance 2.0 实测对比",
    description:"同一个 prompt 跑了两个模型，结论：Kling 在真实自然场景上遥遥领先，Seedance 在抽象艺术风格上更胜一筹。具体数据和视频对比见下期。",
    text_bg:"linear-gradient(135deg,#064e3b,#065f46,#047857)",
    tags:["模型对比","Kling","Seedance"],
    trending_score:2100, tsDay:1,
    creatorKey:"kling_studio",
    engagement:{likes:1540,views:23800,prompt_copies:0},
    prompt_data:{prompt:"",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
  // ── Single image posts ──
  { id:"i1", content_type:"image",
    images:["aiv13"],
    title:"极光参考图 — 冰岛现场拍摄",
    description:"这是我在冰岛实地拍摄的原始参考图，用于训练 Aurora Circuit 的光影方向感。把真实照片喂给 AI 之前，要先理解它在说什么。",
    trending_score:445, tsDay:2,
    creatorKey:"kling_studio",
    engagement:{likes:312,views:5600,prompt_copies:89},
    prompt_data:{prompt:"",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
  { id:"i2", content_type:"image",
    images:["aiv14"],
    title:"ComfyUI 工作流截图",
    description:"分享我生成 Neon Bloom 系列的完整 ComfyUI 节点工作流。KSampler 参数、ControlNet 权重、VAE 选择都在图里，可以直接复刻。",
    trending_score:678, tsDay:1,
    creatorKey:"flux_dreamer",
    engagement:{likes:534,views:8900,prompt_copies:234},
    prompt_data:{prompt:"",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
  // ── Multi-image posts ──
  { id:"m1", content_type:"images",
    images:["aiv15","aiv16","aiv17"],
    title:"3 种风格的同一 Prompt 对比",
    description:"用同一段 prompt 在三个模型上分别跑出来的结果，从左到右：Seedance / Veo / Kling。构图相近，但光影处理和细节质感差异非常明显。",
    trending_score:3100, tsDay:0,
    creatorKey:"runway_vfx",
    engagement:{likes:2240,views:38000,prompt_copies:567},
    prompt_data:{prompt:"cinematic neon rain alley, tokyo night, puddle reflections, anamorphic",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
  { id:"m2", content_type:"images",
    images:["aiv18","aiv19","aiv20","aiv21"],
    title:"我的工作台 — 4K 显示器 + M4 Max 开发环境",
    description:"很多人问我跑本地推理的硬件配置。目前主力是 M4 Max 128GB + 4K 外接显示器，跑 ComfyUI + Ollama 同时在线基本不卡。详细配置和预算清单在评论区。",
    trending_score:920, tsDay:3,
    creatorKey:"flux_dreamer",
    engagement:{likes:780,views:14200,prompt_copies:45},
    prompt_data:{prompt:"",seed:0,sampler:"",steps:0,cfg_scale:0},
    metadata:{model:"",fps:0,duration:0,resolution:""}
  },
];

// ─── SEED: 私信会话 ────────────────────────────────────────────────────────────
const SEED_CONVERSATIONS = [
  { id:"c1", peerKey:"runway_vfx", unread:1, lastTs:"昨天 15:10", messages:[
      {from:"me",  text:"你好 Sarah，看了你的《Underwater Cathedral》特别喜欢。我们品牌想做一支水下主题的产品片，方便聊聊吗？", ts:"昨天 14:20"},
      {from:"peer",text:"你好！谢谢喜欢～完全可以。先说下大概时长、交付时间和预算区间吧，我好评估。", ts:"昨天 15:02"},
      {from:"peer",text:"对了，是竖版还是横版？投放在哪些平台？", ts:"昨天 15:10"},
  ]},
  { id:"c2", peerKey:"kling_studio", unread:0, lastTs:"3天前", messages:[
      {from:"me",  text:"Jinho 你好，想咨询纪录片风格的城市夜景片，能接单吗？", ts:"3天前"},
      {from:"peer",text:"可以的，最近档期有点满，下周会空出来。你把 brief 发我看看。", ts:"3天前"},
  ]},
];

// ─── SEED: 需求广场 ────────────────────────────────────────────────────────────
const SEED_DEMANDS = [
  { id:"d1", brand:"NOVA 美妆", brandColor:"#EC4899",
    title:"七夕限定口红系列 · 15 秒竖版广告 ×3",
    budget:"¥20,000 – 35,000", deadline:"2026-07-10",
    models:["Veo","Kling"], styleTags:["唯美","微距","液态质感"],
    description:"新品口红七夕礼盒，需要 3 支 15 秒竖版短视频用于抖音/小红书投放。要求质感高级，参考液态金属流动、花瓣绽放的微距镜头。会提供产品 3D 模型与 VI 规范。",
    createdAt:"2天前", status:"open",
    bids:[
      {id:"b1", creatorKey:"runway_vfx",  amount:"¥30,000", days:"18 天", message:"15 年影视 VFX 经验，可保证微距质感与商业级交付，附往期奢侈品案例。", ts:"1天前"},
      {id:"b2", creatorKey:"flux_dreamer", amount:"¥24,000", days:"21 天", message:"擅长液态质感与花卉绽放序列，可先出 1 支样片再确认风格。", ts:"昨天"},
    ]},
  { id:"d2", brand:"理想城市 地产", brandColor:"#0891B2",
    title:"楼盘宣传片 · AI 城市夜景 + 航拍质感 30 秒",
    budget:"¥15,000 – 25,000", deadline:"2026-07-20",
    models:["Kling","Seedance"], styleTags:["纪录片","城市夜景","航拍"],
    description:"高端住宅项目，需要 30 秒城市夜景宣传片，纪录片质感，航拍后退镜头为主，体现城市天际线与生活感。需 4K 交付。",
    createdAt:"5天前", status:"open",
    bids:[
      {id:"b3", creatorKey:"kling_studio", amount:"¥22,000", days:"14 天", message:"首尔工作室，纪录片风格是主力方向，三星/现代案例可参考。", ts:"4天前"},
    ]},
  { id:"d3", brand:"声波 音乐厂牌", brandColor:"#7C3AED",
    title:"电子单曲 MV · 抽象视觉无缝循环 60 秒",
    budget:"¥8,000 – 12,000", deadline:"2026-07-05",
    models:["Seedance","Runway"], styleTags:["抽象","赛博","循环"],
    description:"独立电子单曲，需要 60 秒抽象视觉 MV，分形/粒子/赛博霓虹风格，能随节奏律动的无缝循环。预算有限但风格自由度高。",
    createdAt:"1周前", status:"open",
    bids:[]},
];

function fmt(n){ return n>=1000?`${(n/1000).toFixed(n>=10000?0:1)}k`:String(n); }

function CxDots({score}){
  const filled=Math.round((score/3.0)*5);
  return <div className="cx-dots">{[0,1,2,3,4].map(i=><div key={i} className={`cxd${i<filled?" on":""}`}/>)}</div>;
}

// ─── PROMPT ENGINE ────────────────────────────────────────────────────────────
function PromptEngine({video}){
  const p=video.prompt_data,m=video.metadata,e=video.engagement;
  const ct=video.content_type||"video";
  const desc=video.description||"";
  const clampedDesc=desc.length>999?desc.slice(0,999)+"…":desc;
  const isVideo=ct==="video";

  return(
    <div className="pe">
      {/* Description — shown for all types */}
      {clampedDesc&&(
        <div>
          <div className="pe-lbl">作品描述</div>
          <div className="desc-box">{clampedDesc}</div>
          <div style={{textAlign:"right",fontSize:10.5,color:"#B8C5D6",marginTop:4}}>{Math.min(desc.length,999)} / 999</div>
        </div>
      )}

      {/* Tags — text posts */}
      {ct==="text"&&video.tags?.length>0&&(
        <div>
          <div className="pe-lbl">话题标签</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {video.tags.map(t=>(
              <span key={t} style={{padding:"4px 12px",borderRadius:100,background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.18)",fontSize:12,color:"#6366F1"}}>#{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* Image count info */}
      {(ct==="image"||ct==="images")&&video.images?.length>0&&(
        <div>
          <div className="pe-lbl">图片</div>
          <div style={{fontSize:13,color:"#4A6080"}}>{video.images.length} 张图片</div>
        </div>
      )}

      {/* Video-only: AI params */}
      {isVideo&&p.seed>0&&(
        <div>
          <div className="pe-lbl">生成参数</div>
          <div className="param-row"><div className="param-head"><span className="pk">Seed</span><span className="pv">{p.seed.toLocaleString()}</span></div><div className="pbar"><div className="pbar-fill" style={{width:`${((p.seed/4294967295)*100).toFixed(2)}%`}}/></div></div>
          <div className="param-row"><div className="param-head"><span className="pk">CFG Scale</span><span className="pv">{p.cfg_scale}</span></div><div className="pbar"><div className="pbar-fill" style={{width:`${(((p.cfg_scale-1)/19)*100).toFixed(1)}%`}}/></div></div>
          <div className="param-row"><div className="param-head"><span className="pk">Sampler</span><span className="pv" style={{fontSize:10.5}}>{p.sampler}</span></div></div>
          <div><div className="param-head" style={{marginBottom:6}}><span className="pk">Steps</span><span className="pv">{p.steps} / 50</span></div><div className="steps-row">{Array.from({length:50},(_,i)=><div key={i} className={`sdot${i<p.steps?" on":""}`}/>)}</div></div>
        </div>
      )}

      {/* Video-only: output info */}
      {isVideo&&m.model&&(
        <div>
          <div className="pe-lbl">输出信息</div>
          <div className="meta-g">
            <div className="meta-cell"><div className="mck">模型</div><div className="mcv" style={{fontSize:11.5}}>{m.model}</div></div>
            <div className="meta-cell"><div className="mck">分辨率</div><div className="mcv" style={{fontSize:11}}>{m.resolution}</div></div>
            <div className="meta-cell"><div className="mck">帧率</div><div className="mcv">{m.fps} fps</div></div>
            <div className="meta-cell"><div className="mck">时长</div><div className="mcv">{m.duration}s</div></div>
          </div>
        </div>
      )}

      {/* Engagement — all types */}
      <div className="eng-strip">
        <div className="eng-item"><div className="eng-n">{fmt(e.likes)}</div><div className="eng-l">点赞</div></div>
        <div className="eng-item"><div className="eng-n">{fmt(e.views)}</div><div className="eng-l">浏览</div></div>
        {isVideo&&<div className="eng-item"><div className="eng-n">{fmt(e.prompt_copies)}</div><div className="eng-l">复刻</div></div>}
      </div>
    </div>
  );
}

// ─── IMAGE CAROUSEL (for overlay) ───────────────────────────────────────────
function ImgCarousel({imgs,title}){
  const [idx,setIdx]=useState(0);
  if(!imgs||imgs.length===0) return null;
  return(
    <div style={{width:"100%",height:"100%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <img src={`https://picsum.photos/seed/${imgs[idx]}/800/900`} alt={title}
        style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
      {imgs.length>1&&(
        <>
          {/* Prev / Next */}
          <button onClick={()=>setIdx(i=>(i-1+imgs.length)%imgs.length)}
            style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.85)",border:"none",cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,.15)"}}>‹</button>
          <button onClick={()=>setIdx(i=>(i+1)%imgs.length)}
            style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.85)",border:"none",cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,.15)"}}>›</button>
          {/* Dots */}
          <div style={{position:"absolute",bottom:14,left:"50%",transform:"translateX(-50%)",display:"flex",gap:6}}>
            {imgs.map((_,i)=>(
              <div key={i} onClick={()=>setIdx(i)} style={{width:i===idx?18:6,height:6,borderRadius:3,background:i===idx?"#fff":"rgba(255,255,255,.5)",cursor:"pointer",transition:"all .2s"}}/>
            ))}
          </div>
          {/* Counter */}
          <div style={{position:"absolute",top:12,right:12,background:"rgba(0,0,0,.5)",color:"#fff",padding:"3px 10px",borderRadius:100,fontSize:12,backdropFilter:"blur(6px)"}}>
            {idx+1} / {imgs.length}
          </div>
        </>
      )}
    </div>
  );
}

// ─── VIDEO OVERLAY ────────────────────────────────────────────────────────────
function VideoOverlay({video,onClose,onViewProfile,onMessage}){
  const ms=MODEL_STYLE[video.model_type];
  const creator=CREATORS[video.creatorKey];
  // scroll lock handled by CSS on .ov-bg
  return(
    <div className="ov-bg" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="ov-panel">
        <div className="ov-left">
          {(()=>{
            const ct=video.content_type||"video";
            if(ct==="text") return(
              <div style={{width:"100%",height:"100%",background:video.text_bg||"linear-gradient(135deg,#312e81,#4338ca)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 36px",position:"relative"}}>
                <div style={{position:"absolute",inset:0,opacity:.12,backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0px,rgba(255,255,255,.1) 1px,transparent 1px,transparent 14px)"}}/>
                {video.tags?.length>0&&(
                  <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap",justifyContent:"center",position:"relative",zIndex:1}}>
                    {video.tags.map(t=><span key={t} style={{padding:"3px 10px",borderRadius:100,background:"rgba(255,255,255,.15)",fontSize:12,color:"rgba(255,255,255,.9)"}}>{t}</span>)}
                  </div>
                )}
                <div style={{fontFamily:"Noto Serif JP,serif",fontSize:"clamp(16px,2.5vw,22px)",color:"#fff",lineHeight:1.9,textAlign:"center",fontWeight:300,textShadow:"0 1px 6px rgba(0,0,0,.3)",position:"relative",zIndex:1,maxWidth:480}}>
                  {video.description}
                </div>
              </div>
            );
            if(ct==="image"||ct==="images"){
              const imgs=video.images||[];
              return(
                <div style={{width:"100%",height:"100%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",background:"#F5F3FF"}}>
                  <ImgCarousel imgs={imgs} title={video.title}/>
                </div>
              );
            }
            return(
              <>
                <img src={`https://picsum.photos/seed/${video.imgSeed}/800/900`} alt={video.title}/>
                <div className="ov-live"><div className="ldot"/>Playing · Muted</div>
              </>
            );
          })()}
        </div>
        <div className="ov-right">
          <div className="ovh">
            <div>
              <div className="ovh-title">{video.title}</div>
              <div style={{marginTop:7,display:"flex",gap:6,alignItems:"center"}}>
                {video.model_type&&ms&&<span style={{padding:"2px 8px",borderRadius:5,fontSize:11,fontWeight:700,background:ms.bg,color:ms.text}}>{video.model_type}</span>}
                {video.cxScore>0&&<span style={{fontSize:11,color:"#93A8C4"}}>cx {video.cxScore.toFixed(1)}</span>}
                {video.content_type==="text"&&<span style={{padding:"2px 8px",borderRadius:5,fontSize:11,background:"#6366F1",color:"#fff"}}>文字</span>}
                {(video.content_type==="image"||video.content_type==="images")&&<span style={{padding:"2px 8px",borderRadius:5,fontSize:11,background:"#0891B2",color:"#fff"}}>{video.images?.length>1?"多图":"图片"}</span>}
              </div>
            </div>
            <button className="xbtn" onClick={onClose}><X size={14}/></button>
          </div>

          {/* Creator card — redesigned */}
          <div className="ov-creator-card" onClick={()=>{onClose();onViewProfile(video.creatorKey);}}>
            {/* Top row: avatar + name + availability */}
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <div style={{position:"relative",flexShrink:0}}>
                <div style={{width:46,height:46,borderRadius:13,background:creator.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:700,color:"#fff"}}>{creator.initials}</div>
                <div style={{position:"absolute",bottom:-2,right:-2,width:12,height:12,borderRadius:"50%",background:"#10B981",border:"2px solid #fff"}}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:15,fontWeight:600,color:"#1B2D4F",marginBottom:1}}>{creator.name}</div>
                <div style={{fontSize:11.5,color:"#93A8C4"}}>@{creator.username} · {creator.location}</div>
              </div>
              <div style={{flexShrink:0,background:"rgba(16,185,129,.1)",border:"1px solid rgba(16,185,129,.25)",borderRadius:100,padding:"3px 9px",fontSize:11,color:"#059669",fontWeight:500}}>接单中</div>
            </div>

            {/* Tagline */}
            <div style={{fontSize:12.5,color:"#7889A4",lineHeight:1.65,marginBottom:10,padding:"10px 12px",background:"#F8F7FF",borderRadius:10}}>{creator.tagline}</div>

            {/* Stats row */}
            <div style={{display:"flex",gap:0,marginBottom:12,background:"#F0F5FB",borderRadius:10,overflow:"hidden"}}>
              {[["报价",creator.rate||"面议"],["项目",creator.experience.length+"个"],["技术栈",creator.tech_stack.length+"项"]].map(([k,v],i)=>(
                <div key={i} style={{flex:1,padding:"9px 0",textAlign:"center",borderRight:i<2?"1px solid rgba(99,102,241,.1)":"none"}}>
                  <div style={{fontSize:13,fontWeight:600,color:"#1B2D4F"}}>{v}</div>
                  <div style={{fontSize:10,color:"#93A8C4",marginTop:1}}>{k}</div>
                </div>
              ))}
            </div>

            {/* Tech stack pills */}
            <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:12}}>
              {creator.tech_stack.slice(0,5).map(t=>(
                <span key={t} style={{padding:"3px 9px",borderRadius:100,background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.15)",fontSize:11,color:"#6366F1"}}>{t}</span>
              ))}
              {creator.tech_stack.length>5&&<span style={{padding:"3px 9px",borderRadius:100,background:"#F0F5FB",fontSize:11,color:"#93A8C4"}}>+{creator.tech_stack.length-5}</span>}
            </div>

            {/* Action buttons */}
            <div style={{display:"flex",gap:8}} onClick={e=>e.stopPropagation()}>
              <button onClick={()=>{onClose();onMessage&&onMessage(video.creatorKey);}}
                style={{flex:1,padding:"11px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#6366F1,#818CF8)",color:"#fff",fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,fontFamily:"Noto Sans JP,sans-serif"}}>
                <MessageSquare size={14}/>私信合作
              </button>
              <button onClick={()=>{onClose();onViewProfile(video.creatorKey);}}
                style={{flex:1,padding:"11px",borderRadius:10,border:"1.5px solid rgba(99,102,241,.3)",background:"#fff",color:"#6366F1",fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,fontFamily:"Noto Sans JP,sans-serif"}}>
                👤 查看主页
              </button>
            </div>
          </div>

          <PromptEngine video={video}/>
        </div>
      </div>
    </div>
  );
}

// ─── VIDEO CARD ───────────────────────────────────────────────────────────────
function VideoCard({video,onOpen,onViewProfile,aspectRatio='3/4'}){
  const ms=MODEL_STYLE[video.model_type]||{bg:"#6366F1",text:"#fff"};
  const e=video.engagement;
  const creator=CREATORS[video.creatorKey];
  const [liked,setLiked]=useState(false);
  const [likeCount,setLikeCount]=useState(e.likes);
  const [imgIdx,setImgIdx]=useState(0);
  const ct=video.content_type||"video";

  function handleLike(ev){
    ev.stopPropagation();
    setLiked(l=>!l);
    setLikeCount(n=>liked?n-1:n+1);
  }

  // ── Media area ────────────────────────────────────────────────────────────
  function MediaArea(){
    if(ct==="text") return(
      <div className="vcard-text-bg" style={{background:video.text_bg||"linear-gradient(135deg,#312e81,#4338ca)",aspectRatio}}>
        <div className="vcard-text-overlay"/>
        <div className="vcard-text-content">
          {video.description?.slice(0,120)}{video.description?.length>120?"…":""}
        </div>
        {video.tags?.length>0&&(
          <div className="vcard-text-tag">
            {video.tags.map(t=><span key={t}>{t}</span>)}
          </div>
        )}
        <div className="card-type-badge">文字</div>
      </div>
    );

    if(ct==="image"||ct==="images"){
      const imgs=video.images||[video.imgSeed];
      const cur=imgs[imgIdx]||imgs[0];
      return(
        <div className="vcard-thumb" style={{aspectRatio,position:"relative"}}>
          <img src={`https://picsum.photos/seed/${cur}/400/600`} alt={video.title} loading="lazy"/>
          {imgs.length>1&&(
            <>
              <button onClick={ev=>{ev.stopPropagation();setImgIdx(idx=>(idx-1+imgs.length)%imgs.length);}}
                style={{position:"absolute",left:6,top:"50%",transform:"translateY(-50%)",width:26,height:26,borderRadius:"50%",background:"rgba(255,255,255,.8)",border:"none",cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>‹</button>
              <button onClick={ev=>{ev.stopPropagation();setImgIdx(idx=>(idx+1)%imgs.length);}}
                style={{position:"absolute",right:6,top:"50%",transform:"translateY(-50%)",width:26,height:26,borderRadius:"50%",background:"rgba(255,255,255,.8)",border:"none",cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>›</button>
              <div className="img-dots">
                {imgs.map((_,i)=><div key={i} className={`img-dot${i===imgIdx?" on":""}`}/>)}
              </div>
            </>
          )}
          <div className="card-type-badge">{imgs.length>1?"多图":"图片"}</div>
          <CxDots score={video.cxScore||0}/>
        </div>
      );
    }

    // default: video
    return(
      <div className="vcard-thumb" style={{aspectRatio}}>
        <img src={`https://picsum.photos/seed/${video.imgSeed}/400/600`} alt={video.title} loading="lazy"/>
        <div className="play-layer"><div className="play-ring"><Play size={15} fill="#fff" color="#fff"/></div></div>
        <div className="prog-bar"><div className="prog-fill"/></div>
        <div className="mbadge" style={{background:ms.bg,color:ms.text}}>{video.model_type}</div>
        <CxDots score={video.cxScore||0}/>
      </div>
    );
  }

  return(
    <div className="vcard" onClick={()=>onOpen(video)}>
      {MediaArea()}
      <div className="cinfo">
        <div className="ctitle">{video.title}</div>
        <div className="cstats">
          <span className="cstat"><Eye size={10}/> {fmt(e.views)}</span>
          {ct==="video"&&<span className="cstat"><Code2 size={10}/> {fmt(e.prompt_copies)}</span>}
        </div>
        <div className="cfooter">
          <div className="cav-row" onClick={ev=>{ev.stopPropagation();onViewProfile(video.creatorKey);}}>
            <div className="cav" style={{background:creator.color}}>{creator.initials}</div>
            <span className="cname">@{creator.username}</span>
          </div>
          <button className={`like-btn${liked?" liked":""}`} onClick={handleLike}>
            <Heart size={13} fill={liked?"#EF4444":"none"} color={liked?"#EF4444":"currentColor"}/>
            {fmt(likeCount)}
          </button>
        </div>
      </div>
    </div>
  );
}






const AVATAR_COLORS=["#6366F1","#0891B2","#F59E0B","#EF4444","#10B981","#EC4899","#8B5CF6","#F97316","#06B6D4","#84CC16"];
const SKILL_TAGS=["Kling","Seedance","Veo","ComfyUI","After Effects","DaVinci Resolve","ControlNet","AnimateDiff","Stable Diffusion","Luma","Pika","Topaz AI","Premiere Pro","Cinema 4D","Blender","Nuke","Runway","Midjourney","MotionBrush","Sora"];

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({onRegister,onLogin}){
  const [form,setForm]=useState({account:"",password:""});
  const [showPwd,setShowPwd]=useState(false);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  function handle(){
    if(!form.account||!form.password){setError("请填写完整信息");return;}
    setError("");setLoading(true);
    setTimeout(()=>{setLoading(false);onLogin({name:form.account.split("@")[0].slice(0,8)||"用户",email:form.account,color:AVATAR_COLORS[0]});},1400);
  }
  return(
    <div className="auth-screen">
      <div className="auth-phone" style={{padding:"32px 20px 60px"}}>
        <div className="auth-inner">
          <div className="auth-top">
            <div className="auth-brand"><div className="auth-brand-mark">🐾</div><div className="auth-brand-name">Magic<em>MeoW</em></div></div>
            <div className="auth-h1">欢迎回来</div>
            <div className="auth-hint">登录你的魔法喵呜账号</div>
          </div>
          <div className="auth-body" style={{paddingTop:28}}>
            {error&&<div className="auth-error">⚠ {error}</div>}
            <div className="auth-field">
              <label className="auth-label">邮箱 / 手机号</label>
              <input className="auth-input" placeholder="请输入邮箱或手机号" value={form.account} onChange={e=>setForm({...form,account:e.target.value})}/>
            </div>
            <div className="auth-field">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <label className="auth-label" style={{margin:0}}>密码</label>
                <span style={{fontSize:12.5,color:"#6366F1",cursor:"pointer"}}>忘记密码？</span>
              </div>
              <div className="pwd-row">
                <input className="auth-input" type={showPwd?"text":"password"} placeholder="请输入密码" style={{paddingRight:52}}
                  value={form.password} onChange={e=>setForm({...form,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&handle()}/>
                <button className="pwd-eye" onClick={()=>setShowPwd(v=>!v)}>{showPwd?"隐藏":"显示"}</button>
              </div>
            </div>
          </div>
          <div className="auth-footer">
            <button className="auth-btn-primary" disabled={loading} onClick={handle}>{loading?"登录中…":"登录"}</button>
            <div className="auth-divider"><div className="auth-divider-line"/><span className="auth-divider-txt">或</span><div className="auth-divider-line"/></div>
            <button className="auth-btn-secondary" onClick={onRegister}>注册新账号</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE (4-step) ───────────────────────────────────────────────────
const REG_STEPS=[
  {title:"创建账号",    sub:"填写登录信息，开启你的创作之旅"},
  {title:"个人资料",    sub:"让大家认识独一无二的你"},
  {title:"技能标签",    sub:"选择你擅长的工具，吸引合适的客户"},
  {title:"工作经历",    sub:"展示你的经历，建立专业信任"},
];

function RegisterPage({onLogin,onLoginPage}){
  const [step,setStep]=useState(0);
  const [done,setDone]=useState(false);
  const [form,setForm]=useState({email:"",phone:"",password:"",confirm:"",nickname:"",avatarColor:AVATAR_COLORS[0],bio:"",tags:[],customTag:"",experiences:[{company:"",role:"",period:"",desc:""}]});
  const [errors,setErrors]=useState({});
  const [showPwd,setShowPwd]=useState(false);

  function validate(){
    const e={};
    if(step===0){
      if(!form.email&&!form.phone) e.account="请填写邮箱或手机号";
      if(!form.password) e.password="请设置密码";
      else if(form.password.length<6) e.password="密码至少 6 位";
      if(form.password!==form.confirm) e.confirm="两次密码不一致";
    }
    if(step===1) if(!form.nickname) e.nickname="请填写昵称";
    setErrors(e);
    return !Object.keys(e).length;
  }
  function next(){if(validate()){setStep(s=>s+1);setErrors({});}}
  function prev(){setStep(s=>s-1);setErrors({});}
  function toggleTag(t){setForm(f=>({...f,tags:f.tags.includes(t)?f.tags.filter(x=>x!==t):[...f.tags,t]}));}
  function addCustomTag(){const t=form.customTag.trim();if(t&&!form.tags.includes(t))setForm(f=>({...f,tags:[...f.tags,t],customTag:""}));}
  function addExp(){setForm(f=>({...f,experiences:[...f.experiences,{company:"",role:"",period:"",desc:""}]}));}
  function delExp(i){setForm(f=>({...f,experiences:f.experiences.filter((_,j)=>j!==i)}));}
  function setExp(i,k,v){setForm(f=>({...f,experiences:f.experiences.map((e,j)=>j===i?{...e,[k]:v}:e)}));}
  function submit(){setDone(true);setTimeout(()=>onLogin({name:form.nickname,email:form.email,color:form.avatarColor,tags:form.tags,experiences:form.experiences}),2600);}

  const s=REG_STEPS[step];

  if(done) return(
    <div className="auth-screen"><div className="auth-phone" style={{padding:"32px 20px 60px"}}><div className="auth-inner">
      <div className="auth-top"><div className="auth-brand"><div className="auth-brand-mark">🐾</div><div className="auth-brand-name">Magic<em>MeoW</em></div></div></div>
      <div className="reg-success">
        <div className="reg-success-icon">🎉</div>
        <div className="reg-success-title">注册成功！</div>
        <div className="reg-success-sub">欢迎加入魔法喵呜<br/>正在为你初始化创作空间…</div>
        <div className="reg-progress"><div className="reg-progress-fill"/></div>
      </div>
    </div></div></div>
  );

  return(
    <div className="auth-screen">
      <div className="auth-phone" style={{padding:"32px 20px 60px"}}>
        <div className="auth-inner">
          <div className="auth-top">
            <div className="auth-brand"><div className="auth-brand-mark">🐾</div><div className="auth-brand-name">Magic<em>MeoW</em></div><span style={{marginLeft:"auto",fontSize:12,color:"#B8C5D6"}}>注册账号</span></div>
            <div className="step-dots">{REG_STEPS.map((_,i)=><div key={i} className={`sdot-item${i<step?" done":i===step?" active":" todo"}`}/>)}</div>
            <div className="step-header">
              <div className="step-num">步骤 {step+1} · {s.title}</div>
              <div style={{fontSize:13,color:"#93A8C4",marginTop:2,lineHeight:1.5}}>{s.sub}</div>
            </div>
          </div>
          <div className="auth-body">
            {step===0&&(<div>
              {errors.account&&<div className="auth-error">⚠ {errors.account}</div>}
              <div className="auth-field"><label className="auth-label">邮箱</label><input className="auth-input" type="email" placeholder="example@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div>
              <div className="auth-field"><label className="auth-label">手机号</label><input className="auth-input" type="tel" placeholder="+86 138 0000 0000" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></div>
              <div className="auth-field">
                <label className="auth-label">设置密码</label>
                <div className="pwd-row"><input className="auth-input" type={showPwd?"text":"password"} placeholder="至少 6 位" style={{paddingRight:52}} value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button className="pwd-eye" onClick={()=>setShowPwd(v=>!v)}>{showPwd?"隐藏":"显示"}</button></div>
                {errors.password&&<div style={{fontSize:12,color:"#EF4444",marginTop:5}}>⚠ {errors.password}</div>}
              </div>
              <div className="auth-field"><label className="auth-label">确认密码</label><input className="auth-input" type="password" placeholder="再次输入密码" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})}/>{errors.confirm&&<div style={{fontSize:12,color:"#EF4444",marginTop:5}}>⚠ {errors.confirm}</div>}</div>
            </div>)}
            {step===1&&(<div>
              <div className="auth-field"><label className="auth-label">昵称 *</label><input className="auth-input" placeholder="你想被大家怎么称呼？" value={form.nickname} onChange={e=>setForm({...form,nickname:e.target.value})}/>{errors.nickname&&<div style={{fontSize:12,color:"#EF4444",marginTop:5}}>⚠ {errors.nickname}</div>}</div>
              <div className="auth-field">
                <label className="auth-label">头像颜色</label>
                <div className="color-row">{AVATAR_COLORS.map(col=><div key={col} className={`cswatch${form.avatarColor===col?" on":""}`} style={{background:col}} onClick={()=>setForm({...form,avatarColor:col})}/>)}</div>
                <div className="av-preview"><div className="av-circle" style={{background:form.avatarColor}}>{form.nickname?form.nickname[0].toUpperCase():"?"}</div><div><div className="av-nick">{form.nickname||"你的昵称"}</div><div className="av-sub">头像预览</div></div></div>
              </div>
              <div className="auth-field"><label className="auth-label">自我介绍</label><textarea className="auth-textarea" style={{minHeight:90}} placeholder="用几句话介绍你的创作风格…" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})}/></div>
            </div>)}
            {step===2&&(<div>
              <div className="auth-field"><div className="tag-grid">{SKILL_TAGS.map(t=><button key={t} className={`tag-pill${form.tags.includes(t)?" on":""}`} onClick={()=>toggleTag(t)}>{t}</button>)}</div></div>
              <div className="auth-field" style={{marginTop:8}}>
                <label className="auth-label">自定义标签</label>
                <div style={{display:"flex",gap:10}}><input className="auth-input" style={{flex:1}} placeholder="输入自定义技能" value={form.customTag} onChange={e=>setForm({...form,customTag:e.target.value})} onKeyDown={e=>e.key==="Enter"&&addCustomTag()}/><button className="auth-btn-secondary" style={{width:"auto",padding:"0 18px",margin:0,whiteSpace:"nowrap"}} onClick={addCustomTag}>添加</button></div>
              </div>
              {form.tags.length>0&&<div style={{marginTop:4,padding:"12px 14px",background:"#F8F7FF",borderRadius:12}}><div style={{fontSize:11.5,color:"#93A8C4",marginBottom:8}}>已选 {form.tags.length} 个</div><div className="tag-grid">{form.tags.map(t=><button key={t} className="tag-pill on" onClick={()=>toggleTag(t)}>{t} ×</button>)}</div></div>}
            </div>)}
            {step===3&&(<div>
              {form.experiences.map((exp,i)=>(
                <div key={i} className="exp-card">
                  <div className="exp-card-top"><span className="exp-card-num">经历 {i+1}</span>{form.experiences.length>1&&<button className="exp-del-btn" onClick={()=>delExp(i)}>×</button>}</div>
                  <div className="auth-field" style={{marginBottom:12}}><label className="auth-label">公司 / 工作室</label><input className="auth-input" placeholder="公司名称" value={exp.company} onChange={e=>setExp(i,"company",e.target.value)}/></div>
                  <div className="auth-field" style={{marginBottom:12}}><label className="auth-label">职位</label><input className="auth-input" placeholder="职位名称" value={exp.role} onChange={e=>setExp(i,"role",e.target.value)}/></div>
                  <div className="auth-field" style={{marginBottom:12}}><label className="auth-label">时间段</label><input className="auth-input" placeholder="2022 — 至今" value={exp.period} onChange={e=>setExp(i,"period",e.target.value)}/></div>
                  <div className="auth-field" style={{marginBottom:0}}><label className="auth-label">工作描述</label><textarea className="auth-textarea" style={{minHeight:64}} placeholder="主要工作内容和成果…" value={exp.desc} onChange={e=>setExp(i,"desc",e.target.value)}/></div>
                </div>
              ))}
              <button className="add-exp-btn" onClick={addExp}>＋ 添加一段经历</button>
            </div>)}
            <div style={{height:24}}/>
          </div>
          <div className="auth-footer">
            <button className="auth-btn-primary" onClick={step<REG_STEPS.length-1?next:submit}>{step<REG_STEPS.length-1?"下一步 →":"完成注册 🎉"}</button>
            <button className="auth-btn-secondary" onClick={step>0?prev:onLoginPage}>{step>0?"← 上一步":"已有账号，去登录"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── USER DASHBOARD ──────────────────────────────────────────────────────────
function UserDashboard({authUser,setAuthUser,onGoFeed,onOpenVideo,conversations=[],onSendMessage,demands=[],onOpenDemand,initialTab="overview"}){
  const [tab,setTab]=useState(initialTab);
  const [saved,setSaved]=useState(false);
  const [profile,setProfile]=useState({
    name:       authUser.name||"",
    bio:        authUser.bio||"",
    location:   authUser.location||"",
    rate:       authUser.rate||"",
    email:      authUser.email||"",
    wechat:     authUser.wechat||"",
    linkedin:   authUser.linkedin||"",
    website:    authUser.website||"",
    avatarColor:authUser.color||AVATAR_COLORS[0],
    tags:       authUser.tags||[],
    experiences:authUser.experiences||[{company:"",role:"",period:"",desc:""}],
  });

  // Upload state
  const [uploadType,setUploadType]=useState("video");
  const [upForm,setUpForm]=useState({title:"",description:"",model:"Kling 2.0",prompt:"",negative:"",seed:"",sampler:"DPM++ 2M Karras",steps:"30",cfg:"7.5"});
  const [videoFile,setVideoFile]=useState(null);
  const [imageFiles,setImageFiles]=useState([]);
  const [uploading,setUploading]=useState(false);
  const [uploadDone,setUploadDone]=useState(false);

  const myPosts=VIDEOS.filter(v=>v.creatorKey==="flux_dreamer"); // simulate user's posts
  const totalLikes=myPosts.reduce((s,v)=>s+v.engagement.likes,0);
  const totalViews=myPosts.reduce((s,v)=>s+v.engagement.views,0);
  const totalRemixes=myPosts.reduce((s,v)=>s+v.engagement.prompt_copies,0);

  function saveProfile(){
    setAuthUser({...authUser,...profile,color:profile.avatarColor});
    setSaved(true);
    setTimeout(()=>setSaved(false),2500);
  }

  function setExp(i,k,v){setProfile(p=>({...p,experiences:p.experiences.map((e,j)=>j===i?{...e,[k]:v}:e)}));}
  function addExp(){setProfile(p=>({...p,experiences:[...p.experiences,{company:"",role:"",period:"",desc:""}]}));}
  function delExp(i){setProfile(p=>({...p,experiences:p.experiences.filter((_,j)=>j!==i)}));}
  function toggleTag(t){setProfile(p=>({...p,tags:p.tags.includes(t)?p.tags.filter(x=>x!==t):[...p.tags,t]}));}

  function submitUpload(){
    if(!upForm.title) return;
    setUploading(true);
    setTimeout(()=>{setUploading(false);setUploadDone(true);setTimeout(()=>{setUploadDone(false);setUpForm({title:"",description:"",model:"Kling 2.0",prompt:"",negative:"",seed:"",sampler:"DPM++ 2M Karras",steps:"30",cfg:"7.5"});setVideoFile(null);setImageFiles([]);},2000);},1600);
  }

  const dashUnread=conversations.reduce((s,c)=>s+(c.unread||0),0);
  const NAV=[
    {key:"overview",icon:"📊",label:"概览"},
    {key:"upload",  icon:"⬆️",label:"上传"},
    {key:"messages",icon:"💬",label:"私信"},
    {key:"demands", icon:"📋",label:"需求"},
    {key:"edit",    icon:"✏️",label:"编辑资料"},
    {key:"posts",   icon:"🎬",label:"我的作品"},
  ];

  return(
    <div className="dashboard">
      {/* Sidebar */}
      <div className="dash-sidebar">
        <div className="dash-user-card">
          <div className="dash-user-av" style={{background:profile.avatarColor}}>
            {profile.name?profile.name[0].toUpperCase():"?"}
          </div>
          <div>
            <div className="dash-user-name">{profile.name||"未命名用户"}</div>
            <div className="dash-user-handle">@{authUser.email?.split("@")[0]||"user"}</div>
          </div>
        </div>
        <div className="dash-nav">
          {NAV.map(n=>(
            <button key={n.key} className={`dash-nav-item${tab===n.key?" on":""}`} onClick={()=>setTab(n.key)} style={{position:"relative"}}>
              <span style={{fontSize:16}}>{n.icon}</span>
              {n.label}
              {n.key==="messages"&&dashUnread>0&&<span className="nav-badge">{dashUnread}</span>}
            </button>
          ))}
          <div className="dash-nav-sep"/>
          <button className="dash-nav-item" onClick={onGoFeed}>← 返回首页</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dash-main">

        {/* ── 概览 ── */}
        {tab==="overview"&&(
          <div>
            <div className="dash-section-title">创作概览</div>
            <div className="quick-upload" onClick={()=>setTab("upload")}>
              <div style={{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg,#6366F1,#818CF8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>⬆️</div>
              <div>
                <div style={{fontSize:15,fontWeight:500,color:"#1B2D4F",marginBottom:3}}>发布新内容</div>
                <div style={{fontSize:13,color:"#7889A4"}}>分享你的视频、图片或创作思考</div>
              </div>
              <div style={{marginLeft:"auto",fontSize:20}}>→</div>
            </div>
            <div className="dash-stats">
              {[["📹",myPosts.length,"已发布"],["👁",fmt(totalViews),"总浏览"],["❤️",fmt(totalLikes),"获赞"],["🔁",fmt(totalRemixes),"被复刻"]].map(([icon,val,lbl])=>(
                <div key={lbl} className="stat-card">
                  <div className="stat-card-icon">{icon}</div>
                  <div className="stat-card-val">{val}</div>
                  <div className="stat-card-lbl">{lbl}</div>
                </div>
              ))}
            </div>
            <div className="dash-section-title">最近发布</div>
            <div style={{columns:3,columnGap:10}}>
              {myPosts.slice(0,6).map((v,i)=>(
                <div key={v.id} style={{breakInside:"avoid",marginBottom:10}}>
                  <VideoCard video={v} onOpen={onOpenVideo} onViewProfile={()=>{}} aspectRatio={getAspect(i)}/>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 上传 ── */}
        {tab==="upload"&&(
          <div style={{maxWidth:580}}>
            <div className="dash-section-title">上传新内容</div>
            {uploadDone&&<div className="save-success">✓ 已发布！内容将在审核后出现在首页。</div>}
            <div className="edit-section">
              <div className="edit-section-title">内容类型</div>
              <div className="type-tabs">
                {[["video","🎬 视频"],["image","🖼 图片"],["text","✏️ 文字"]].map(([t,l])=>(
                  <button key={t} className={`type-tab${uploadType===t?" on":""}`} onClick={()=>setUploadType(t)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="edit-section">
              <div className="edit-section-title">基本信息</div>
              <div className="auth-field">
                <label className="auth-label">标题 *</label>
                <input className="auth-input" placeholder="为你的作品起一个标题" value={upForm.title} onChange={e=>setUpForm({...upForm,title:e.target.value})}/>
              </div>
              <div className="auth-field">
                <label className="auth-label">描述（最多 999 字）</label>
                <textarea className="auth-textarea" style={{minHeight:80}} placeholder="描述你的创作过程、灵感来源，或想传递的内容…" value={upForm.description} onChange={e=>setUpForm({...upForm,description:e.target.value.slice(0,999)})}/>
                <div style={{textAlign:"right",fontSize:11,color:"#B8C5D6",marginTop:3}}>{upForm.description.length}/999</div>
              </div>
            </div>
            {uploadType!=="text"&&(
              <div className="edit-section">
                <div className="edit-section-title">{uploadType==="video"?"视频文件":"图片文件"}</div>
                <div className={`upload-zone${videoFile||imageFiles.length>0?" has-file":""}`}
                  onClick={()=>document.getElementById("dash-file-inp").click()}>
                  {videoFile?(
                    <div className="file-preview"><Play size={15} color="#6366F1"/>{videoFile.name}</div>
                  ):imageFiles.length>0?(
                    <div className="file-preview"><ImageIcon size={15} color="#6366F1"/>{imageFiles.length} 张图片已选择</div>
                  ):(
                    <>
                      <div className="upload-icon"><Upload size={18} color="#6366F1"/></div>
                      <div className="upload-zone-label">{uploadType==="video"?"点击选择视频":"点击选择图片（可多选）"}</div>
                      <div className="upload-zone-sub">{uploadType==="video"?"MP4 / MOV，最大 500MB":"JPG / PNG / WebP，最多 9 张"}</div>
                    </>
                  )}
                </div>
                <input id="dash-file-inp" type="file"
                  accept={uploadType==="video"?"video/*":"image/*"}
                  multiple={uploadType==="image"}
                  style={{display:"none"}}
                  onChange={e=>{
                    if(uploadType==="video") setVideoFile(e.target.files[0]);
                    else setImageFiles(Array.from(e.target.files).slice(0,9));
                  }}/>
              </div>
            )}
            {uploadType==="video"&&(
              <div className="edit-section">
                <div className="edit-section-title">AI 参数（选填）</div>
                <div className="auth-field">
                  <label className="auth-label">Prompt</label>
                  <textarea className="auth-textarea" style={{minHeight:72}} placeholder="生成该视频使用的 prompt…" value={upForm.prompt} onChange={e=>setUpForm({...upForm,prompt:e.target.value})}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <div className="auth-field">
                    <label className="auth-label">模型</label>
                    <select className="auth-input" value={upForm.model} onChange={e=>setUpForm({...upForm,model:e.target.value})}>
                      {["Kling 2.0","Kling 1.6","Seedance 2.0","Veo 3","Runway Gen-3","Sora","Luma","Pika 2.2","HunyuanVideo","Wan 2.1"].map(m=><option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="auth-field">
                    <label className="auth-label">Seed</label>
                    <input className="auth-input" type="number" placeholder="4829374" value={upForm.seed} onChange={e=>setUpForm({...upForm,seed:e.target.value})}/>
                  </div>
                  <div className="auth-field">
                    <label className="auth-label">Steps</label>
                    <input className="auth-input" type="number" placeholder="30" value={upForm.steps} onChange={e=>setUpForm({...upForm,steps:e.target.value})}/>
                  </div>
                  <div className="auth-field">
                    <label className="auth-label">CFG Scale</label>
                    <input className="auth-input" type="number" step="0.5" placeholder="7.5" value={upForm.cfg} onChange={e=>setUpForm({...upForm,cfg:e.target.value})}/>
                  </div>
                </div>
              </div>
            )}
            <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:8}}>
              <button className="auth-btn-secondary" style={{width:"auto",padding:"0 20px",margin:0}}>存草稿</button>
              <button className="save-btn" disabled={!upForm.title||uploading} onClick={submitUpload}>
                {uploading?"发布中…":"发布内容 →"}
              </button>
            </div>
          </div>
        )}

        {/* ── 编辑资料 ── */}
        {tab==="edit"&&(
          <div style={{maxWidth:640}}>
            <div className="dash-section-title">编辑个人资料</div>
            {saved&&<div className="save-success">✓ 资料已保存</div>}

            <div className="edit-section">
              <div className="edit-section-title">基本信息</div>
              <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                <div style={{width:64,height:64,borderRadius:16,background:profile.avatarColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:700,color:"#fff",flexShrink:0}}>
                  {profile.name?profile.name[0].toUpperCase():"?"}
                </div>
                <div>
                  <div style={{fontSize:13,color:"#7889A4",marginBottom:8}}>头像颜色</div>
                  <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                    {AVATAR_COLORS.map(col=>(
                      <div key={col} className={`cswatch${profile.avatarColor===col?" on":""}`}
                        style={{background:col,width:28,height:28}} onClick={()=>setProfile(p=>({...p,avatarColor:col}))}/>
                    ))}
                  </div>
                </div>
              </div>
              <div className="edit-grid">
                <div className="auth-field">
                  <label className="auth-label">昵称</label>
                  <input className="auth-input" placeholder="你的昵称" value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/>
                </div>
                <div className="auth-field">
                  <label className="auth-label">所在地区</label>
                  <input className="auth-input" placeholder="城市，国家" value={profile.location} onChange={e=>setProfile(p=>({...p,location:e.target.value}))}/>
                </div>
              </div>
              <div className="auth-field">
                <label className="auth-label">个人简介</label>
                <textarea className="auth-textarea" style={{minHeight:80}} placeholder="介绍你的创作风格和擅长方向…" value={profile.bio} onChange={e=>setProfile(p=>({...p,bio:e.target.value}))}/>
              </div>
              <div className="auth-field">
                <label className="auth-label">报价参考（每分钟视频）</label>
                <input className="auth-input" placeholder="例：$200–400 /min" value={profile.rate} onChange={e=>setProfile(p=>({...p,rate:e.target.value}))}/>
              </div>
            </div>

            <div className="edit-section">
              <div className="edit-section-title">联系方式</div>
              <div className="edit-grid">
                <div className="auth-field">
                  <label className="auth-label">邮箱</label>
                  <input className="auth-input" type="email" placeholder="email@example.com" value={profile.email} onChange={e=>setProfile(p=>({...p,email:e.target.value}))}/>
                </div>
                <div className="auth-field">
                  <label className="auth-label">微信号</label>
                  <input className="auth-input" placeholder="your_wechat_id" value={profile.wechat} onChange={e=>setProfile(p=>({...p,wechat:e.target.value}))}/>
                </div>
                <div className="auth-field">
                  <label className="auth-label">LinkedIn</label>
                  <input className="auth-input" placeholder="linkedin.com/in/..." value={profile.linkedin} onChange={e=>setProfile(p=>({...p,linkedin:e.target.value}))}/>
                </div>
                <div className="auth-field">
                  <label className="auth-label">个人网站</label>
                  <input className="auth-input" placeholder="yoursite.com" value={profile.website} onChange={e=>setProfile(p=>({...p,website:e.target.value}))}/>
                </div>
              </div>
            </div>

            <div className="edit-section">
              <div className="edit-section-title">技能标签</div>
              <div className="tag-grid">
                {SKILL_TAGS.map(t=>(
                  <button key={t} className={`tag-pill${profile.tags.includes(t)?" on":""}`} onClick={()=>toggleTag(t)}>{t}</button>
                ))}
              </div>
            </div>

            <div className="edit-section">
              <div className="edit-section-title">工作经历</div>
              {profile.experiences.map((exp,i)=>(
                <div key={i} className="exp-card" style={{background:"#F8F7FF",border:"1.5px solid rgba(99,102,241,.1)",borderRadius:12,padding:14,marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                    <span style={{fontSize:12,color:"#93A8C4",fontWeight:500}}>经历 {i+1}</span>
                    {profile.experiences.length>1&&(
                      <button onClick={()=>delExp(i)} style={{background:"none",border:"none",color:"#C4CEDC",cursor:"pointer",fontSize:16}}>×</button>
                    )}
                  </div>
                  <div className="edit-grid" style={{gap:10,marginBottom:10}}>
                    <div className="auth-field" style={{marginBottom:0}}>
                      <label className="auth-label">公司 / 工作室</label>
                      <input className="auth-input" placeholder="公司名称" value={exp.company} onChange={e=>setExp(i,"company",e.target.value)}/>
                    </div>
                    <div className="auth-field" style={{marginBottom:0}}>
                      <label className="auth-label">职位</label>
                      <input className="auth-input" placeholder="职位名称" value={exp.role} onChange={e=>setExp(i,"role",e.target.value)}/>
                    </div>
                  </div>
                  <div className="auth-field" style={{marginBottom:10}}>
                    <label className="auth-label">时间段</label>
                    <input className="auth-input" placeholder="2022 — 至今" value={exp.period} onChange={e=>setExp(i,"period",e.target.value)}/>
                  </div>
                  <div className="auth-field" style={{marginBottom:0}}>
                    <label className="auth-label">工作描述</label>
                    <textarea className="auth-textarea" style={{minHeight:64}} placeholder="主要工作内容和成果…" value={exp.desc} onChange={e=>setExp(i,"desc",e.target.value)}/>
                  </div>
                </div>
              ))}
              <button className="add-exp-btn" onClick={addExp}>＋ 添加一段经历</button>
            </div>

            <div style={{display:"flex",justifyContent:"flex-end",paddingBottom:40}}>
              <button className="save-btn" onClick={saveProfile}>保存资料</button>
            </div>
          </div>
        )}

        {/* ── 我的作品 ── */}
        {tab==="posts"&&(
          <div>
            <div className="dash-section-title">我的作品 ({myPosts.length})</div>
            <div className="my-posts-grid">
              {myPosts.map((v,i)=>(
                <div key={v.id} className="my-post-wrap">
                  <VideoCard video={v} onOpen={onOpenVideo} onViewProfile={()=>{}} aspectRatio={getAspect(i)}/>
                  <div className="my-post-actions">
                    <button className="post-action-btn" style={{background:"rgba(255,255,255,.9)",color:"#6366F1"}} title="编辑">✏</button>
                    <button className="post-action-btn" style={{background:"rgba(239,68,68,.9)",color:"#fff"}} title="删除">🗑</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 私信 ── */}
        {tab==="messages"&&(
          <div>
            <div className="dash-section-title">私信</div>
            <InboxView conversations={conversations} onSend={onSendMessage}/>
          </div>
        )}

        {/* ── 需求与投标 ── */}
        {tab==="demands"&&(()=>{
          const myDemands=demands.filter(d=>d.brand===profile.name);
          const myBids=[];
          demands.forEach(d=>d.bids.forEach(b=>{const w=bidWho(b);if(w.name===profile.name)myBids.push({demand:d,bid:b});}));
          return(
            <div>
              <div className="dash-section-title">我的需求与投标</div>
              <div className="quick-upload" style={{background:"linear-gradient(135deg,#DBEAFE,#EDE9FE)"}} onClick={()=>onOpenDemand&&onOpenDemand()}>
                <div style={{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg,#2563EB,#6366F1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>📋</div>
                <div><div style={{fontSize:15,fontWeight:500,color:"#1B2D4F",marginBottom:3}}>前往需求广场</div><div style={{fontSize:13,color:"#7889A4"}}>发布定制需求，或投标接单</div></div>
                <div style={{marginLeft:"auto",fontSize:20}}>→</div>
              </div>
              <div style={{fontSize:13,fontWeight:600,color:"#1B2D4F",margin:"18px 0 10px"}}>我发布的需求 ({myDemands.length})</div>
              {myDemands.length===0?<div style={{fontSize:13,color:"#B8C5D6",padding:"4px 0 8px"}}>还没有发布需求。</div>:myDemands.map(d=>(
                <div key={d.id} className="demand-card" style={{marginBottom:10}} onClick={()=>onOpenDemand&&onOpenDemand(d.id)}>
                  <div className="demand-title">{d.title}</div>
                  <div className="demand-card-foot"><span className="bids-count"><Users size={13}/>{d.bids.length} 个投标</span><span className="bids-count">{d.budget}</span></div>
                </div>
              ))}
              <div style={{fontSize:13,fontWeight:600,color:"#1B2D4F",margin:"18px 0 10px"}}>我参与的投标 ({myBids.length})</div>
              {myBids.length===0?<div style={{fontSize:13,color:"#B8C5D6",padding:"4px 0 8px"}}>还没有投标记录。</div>:myBids.map(({demand,bid})=>(
                <div key={bid.id} className="demand-card" style={{marginBottom:10}} onClick={()=>onOpenDemand&&onOpenDemand(demand.id)}>
                  <div className="demand-title" style={{fontSize:14}}>{demand.title}</div>
                  <div className="demand-card-foot"><span className="bid-amount">{bid.amount}</span><span className="bids-count">{bid.days}</span></div>
                </div>
              ))}
            </div>
          );
        })()}

      </div>
    </div>
  );
}

// ─── CREATOR PROFILE PAGE ─────────────────────────────────────────────────────
function CreatorProfile({creatorKey,onBack,onOpenVideo,onMessage}){
  const c=CREATORS[creatorKey];
  const videos=VIDEOS.filter(v=>v.creatorKey===creatorKey);
  if(!c) return <div style={{padding:40,textAlign:"center",color:"#93A8C4"}}>创作者信息加载中…</div>;
  return(
    <div className="profile-page">
      <div className="profile-cover">
        <div className="profile-cover-pattern"/>
      </div>
      <div className="profile-header">
        <div className="profile-av-wrap">
          <div className="profile-av" style={{background:c.color}}>{c.initials}</div>
        </div>
        <div className="profile-meta">
          <div>
            <div className="profile-name">{c.name}</div>
            <div className="profile-handle">
              <span>@{c.username}</span>
              <span style={{color:"#DBEAFE"}}>·</span>
              <MapPin size={12} style={{color:"#93A8C4"}}/>
              <span>{c.location}</span>
            </div>
            <div className="profile-tagline">{c.tagline}</div>
            <div className="avail-badge"><div className="avail-dot"/>{c.availability}</div>
          </div>
          <div className="profile-actions">
            <button className="contact-btn primary" onClick={()=>onMessage&&onMessage(creatorKey)}>
              <MessageSquare size={14}/> 私信合作
            </button>
            <a className="contact-btn secondary" href={`mailto:${c.contact?.email||""}`}>
              <Mail size={14}/> 发邮件
            </a>
          </div>
        </div>
      </div>

      <div className="profile-body">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-title">联系方式</div>
            <a className="contact-row" href={`mailto:${c.contact?.email||""}`}>
              <div className="contact-icon"><Mail size={14} color="#2563EB"/></div>
              {c.contact?.email}
            </a>
            <div className="contact-row">
              <div className="contact-icon"><MessageCircle size={14} color="#07C160"/></div>
              WeChat: {c.contact?.wechat}
            </div>
            <a className="contact-row" href={`https://${c.contact?.linkedin}`} target="_blank" rel="noreferrer">
              <div className="contact-icon"><Link size={14} color="#0A66C2"/></div>
              LinkedIn
            </a>
            <a className="contact-row" href={`https://${c.contact?.website}`} target="_blank" rel="noreferrer">
              <div className="contact-icon"><Globe size={14} color="#7889A4"/></div>
              {c.contact?.website}
            </a>
          </div>
          <div className="sidebar-card">
            <div className="sidebar-card-title">报价参考</div>
            <div className="rate-box">
              <div className="rate-label">每分钟视频</div>
              <div className="rate-value">{c.rate||"面议"}</div>
            </div>
          </div>
          <div className="sidebar-card">
            <div className="sidebar-card-title">技术栈</div>
            <div className="skill-tags">
              {c.tech_stack.map(t=><span key={t} className="skill-tag">{t}</span>)}
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="profile-main">
          <div style={{marginBottom:28}}>
            <div className="section-title">关于我</div>
            <p style={{fontSize:13.5,color:"#4A6080",lineHeight:1.8}}>{c.bio}</p>
          </div>
          <div style={{marginBottom:28}}>
            <div className="section-title">工作经历</div>
            <div className="exp-list">
              {c.experience.map((exp,i)=>(
                <div key={i} className="exp-item">
                  <div className="exp-dot-col">
                    <div className="exp-dot"/>
                    {i<c.experience.length-1&&<div className="exp-line"/>}
                  </div>
                  <div className="exp-content">
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-period">{exp.period}</div>
                    <div className="exp-desc">{exp.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-title">作品集 ({videos.length})</div>
            <div className="profile-videos-grid">
              {videos.map((v,i)=>(
                <div key={v.id} className="profile-col-item">
                  <VideoCard video={v} onOpen={onOpenVideo} onViewProfile={()=>{}} aspectRatio={getAspect(i)}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MESSAGE MODAL (站内私信弹窗) ─────────────────────────────────────────────
function MessageModal({creator,conversation,onClose,onSend}){
  const [text,setText]=useState("");
  const msgs=conversation?.messages||[];
  function send(){const t=text.trim();if(!t)return;onSend(t);setText("");}
  return(
    <div className="ov-bg" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="msg-modal">
        <div className="msg-modal-head">
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div className="msg-av" style={{background:creator.color}}>{creator.initials}</div>
            <div>
              <div style={{fontSize:14,fontWeight:600,color:"#1B2D4F"}}>{creator.name}</div>
              <div style={{fontSize:11.5,color:"#93A8C4"}}>@{creator.username} · 通常 1 天内回复</div>
            </div>
          </div>
          <button className="xbtn" onClick={onClose}><X size={14}/></button>
        </div>
        <div className="msg-thread">
          {msgs.length===0?(
            <div className="msg-empty">给 {creator.name} 发第一条消息<br/>介绍你的合作需求、预算和时间吧 ✦</div>
          ):msgs.map((m,i)=>(
            <div key={i} className={`bubble-row ${m.from==="me"?"me":"peer"}`}>
              <div className={`bubble ${m.from==="me"?"me":"peer"}`}>{m.text}<div className="bubble-ts">{m.ts}</div></div>
            </div>
          ))}
        </div>
        <div className="msg-compose">
          <textarea className="msg-input" placeholder="输入消息… (⌘/Ctrl + Enter 发送)" value={text}
            onChange={e=>setText(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();send();}}}/>
          <button className="msg-send" onClick={send}><Send size={15}/>发送</button>
        </div>
      </div>
    </div>
  );
}

// ─── DEMAND HELPERS ───────────────────────────────────────────────────────────
function bidWho(bid){
  if(bid.creatorKey&&CREATORS[bid.creatorKey]){const c=CREATORS[bid.creatorKey];return {name:c.name,color:c.color,initials:c.initials,username:c.username};}
  return {name:bid.name||"创作者",color:bid.color||"#6366F1",initials:bid.initials||"?",username:bid.username||"me"};
}

// ─── DEMANDS PAGE (需求广场) ──────────────────────────────────────────────────
function DemandsPage({demands,authUser,onBid,onPost,onNeedLogin,initialId}){
  const [view,setView]=useState(initialId?"detail":"list");
  const [activeId,setActiveId]=useState(initialId||null);
  const active=demands.find(d=>d.id===activeId);

  function openDetail(id){setActiveId(id);setView("detail");window.scrollTo(0,0);}
  function backToList(){setView("list");setActiveId(null);window.scrollTo(0,0);}

  if(view==="post") return <PostDemand authUser={authUser} onNeedLogin={onNeedLogin} onCancel={backToList} onSubmit={(d)=>{onPost(d);backToList();}}/>;
  if(view==="detail"&&active) return <DemandDetail demand={active} authUser={authUser} onBack={backToList} onBid={onBid} onNeedLogin={onNeedLogin}/>;

  return(
    <div className="demand-page">
      <div className="demand-top">
        <div>
          <div className="demand-h1">需求广场</div>
          <div className="demand-sub">品牌方发布定制视频需求，创作者直接投标接单</div>
        </div>
        <button className="btn-solid" style={{padding:"9px 18px",fontSize:13.5}} onClick={()=>{if(!authUser){onNeedLogin();return;}setView("post");}}>
          ＋ 发布需求
        </button>
      </div>
      <div className="demand-grid">
        {demands.map(d=>(
          <div key={d.id} className="demand-card" onClick={()=>openDetail(d.id)}>
            <div className="brand-chip"><div className="brand-dot" style={{background:d.brandColor}}>{d.brand[0]}</div>{d.brand}<span style={{color:"#C4CEDC"}}>· {d.createdAt}</span></div>
            <div className="demand-title">{d.title}</div>
            <div className="demand-meta-row">
              <span className="mi"><DollarSign size={13} color="#059669"/>{d.budget}</span>
              <span className="mi"><Calendar size={13} color="#93A8C4"/>截止 {d.deadline}</span>
            </div>
            <div className="demand-tags">
              {d.models.map(m=><span key={m} className="dtag model">{m}</span>)}
              {d.styleTags.map(t=><span key={t} className="dtag">{t}</span>)}
            </div>
            <div className="demand-card-foot">
              <span className="bids-count"><Users size={13}/>{d.bids.length} 个投标</span>
              <span className={`demand-status ${d.status}`}>{d.status==="open"?"招标中":"已结束"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DEMAND DETAIL (需求详情 + 投标) ──────────────────────────────────────────
function DemandDetail({demand,authUser,onBack,onBid,onNeedLogin}){
  const [bid,setBid]=useState({amount:"",days:"",message:""});
  const [sent,setSent]=useState(false);
  function submit(){
    if(!authUser){onNeedLogin();return;}
    if(!bid.amount||!bid.message)return;
    onBid(demand.id,{name:authUser.name,color:authUser.color||"#6366F1",initials:(authUser.name||"?")[0].toUpperCase(),
      amount:bid.amount.startsWith("¥")?bid.amount:"¥"+bid.amount,days:bid.days||"待定",message:bid.message,ts:"刚刚"});
    setSent(true);setBid({amount:"",days:"",message:""});setTimeout(()=>setSent(false),2500);
  }
  return(
    <div className="demand-detail">
      <button className="back-btn" style={{marginBottom:14}} onClick={onBack}><ArrowLeft size={14}/>返回需求广场</button>
      <div className="detail-card">
        <div className="brand-chip" style={{marginBottom:12}}><div className="brand-dot" style={{background:demand.brandColor}}>{demand.brand[0]}</div>{demand.brand}<span style={{color:"#C4CEDC"}}>· 发布于 {demand.createdAt}</span></div>
        <div style={{fontSize:19,fontWeight:600,color:"#1B2D4F",lineHeight:1.5,marginBottom:14}}>{demand.title}</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:24,marginBottom:16}}>
          <div><div className="rate-label">预算</div><div className="detail-budget">{demand.budget}</div></div>
          <div><div className="rate-label">交付截止</div><div className="detail-budget" style={{fontSize:18}}>{demand.deadline}</div></div>
        </div>
        <div className="demand-tags" style={{marginBottom:18}}>
          {demand.models.map(m=><span key={m} className="dtag model">{m}</span>)}
          {demand.styleTags.map(t=><span key={t} className="dtag">{t}</span>)}
        </div>
        <div className="pe-lbl">需求描述</div>
        <div className="detail-desc">{demand.description}</div>
      </div>

      <div className="detail-card">
        <div className="section-title" style={{marginTop:0}}>已收到投标 ({demand.bids.length})</div>
        {demand.bids.length===0?(
          <div style={{padding:"20px 0",textAlign:"center",color:"#B8C5D6",fontSize:13}}>还没有投标，来抢第一单 🚀</div>
        ):demand.bids.map(b=>{
          const w=bidWho(b);
          return(
            <div key={b.id} className="bid-card">
              <div className="bid-av" style={{background:w.color}}>{w.initials}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
                  <div style={{fontSize:13.5,fontWeight:600,color:"#1B2D4F"}}>{w.name}<span style={{fontSize:11.5,color:"#93A8C4",fontWeight:400}}> @{w.username}</span></div>
                  <div className="bid-amount">{b.amount}</div>
                </div>
                <div style={{fontSize:11.5,color:"#93A8C4",marginTop:2}}>交付周期 {b.days} · {b.ts}</div>
                <div className="bid-msg">{b.message}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="detail-card">
        <div className="section-title" style={{marginTop:0}}>我要投标</div>
        {sent&&<div className="save-success">✓ 投标已提交！品牌方会通过站内私信与你联系。</div>}
        {!authUser&&<div style={{padding:"10px 14px",background:"#FFF7ED",border:"1px solid #FED7AA",borderRadius:10,fontSize:13,color:"#9A3412",marginBottom:14}}>登录后即可投标接单。<span style={{color:"#2563EB",cursor:"pointer",fontWeight:500}} onClick={onNeedLogin}>去登录 →</span></div>}
        <div className="bid-form-grid">
          <div className="auth-field"><label className="auth-label">报价</label><input className="auth-input" placeholder="如 ¥20,000" value={bid.amount} onChange={e=>setBid({...bid,amount:e.target.value})}/></div>
          <div className="auth-field"><label className="auth-label">交付周期</label><input className="auth-input" placeholder="如 14 天" value={bid.days} onChange={e=>setBid({...bid,days:e.target.value})}/></div>
        </div>
        <div className="auth-field"><label className="auth-label">投标留言</label><textarea className="auth-textarea" placeholder="介绍你的方案、相关案例和优势…" value={bid.message} onChange={e=>setBid({...bid,message:e.target.value})}/></div>
        <button className="save-btn" style={{width:"100%",marginTop:4}} onClick={submit}>提交投标</button>
      </div>
    </div>
  );
}

// ─── POST DEMAND (发布需求) ───────────────────────────────────────────────────
const DEMAND_STYLE_TAGS=["唯美","微距","液态质感","纪录片","城市夜景","航拍","抽象","赛博","循环","写实","梦幻","复古"];
function PostDemand({authUser,onSubmit,onCancel,onNeedLogin}){
  const [f,setF]=useState({brand:authUser?.name||"",title:"",budget:"",deadline:"",description:"",models:[],styleTags:[]});
  function toggle(key,v){setF(s=>({...s,[key]:s[key].includes(v)?s[key].filter(x=>x!==v):[...s[key],v]}));}
  function submit(){
    if(!authUser){onNeedLogin();return;}
    if(!f.title||!f.budget)return;
    onSubmit({brand:f.brand||"匿名品牌",brandColor:AVATAR_COLORS[Math.floor(Math.random()*AVATAR_COLORS.length)],
      title:f.title,budget:f.budget.startsWith("¥")?f.budget:"¥"+f.budget,deadline:f.deadline||"待定",
      models:f.models.length?f.models:["不限"],styleTags:f.styleTags,description:f.description});
  }
  return(
    <div className="demand-detail">
      <button className="back-btn" style={{marginBottom:14}} onClick={onCancel}><ArrowLeft size={14}/>返回需求广场</button>
      <div className="detail-card">
        <div className="section-title" style={{marginTop:0}}>发布定制视频需求</div>
        <div className="auth-field"><label className="auth-label">品牌 / 公司名称</label><input className="auth-input" placeholder="你的品牌或项目名" value={f.brand} onChange={e=>setF({...f,brand:e.target.value})}/></div>
        <div className="auth-field"><label className="auth-label">需求标题 *</label><input className="auth-input" placeholder="一句话说清你要什么视频" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/></div>
        <div className="bid-form-grid">
          <div className="auth-field"><label className="auth-label">预算 *</label><input className="auth-input" placeholder="如 ¥20,000 – 35,000" value={f.budget} onChange={e=>setF({...f,budget:e.target.value})}/></div>
          <div className="auth-field"><label className="auth-label">交付截止</label><input className="auth-input" placeholder="如 2026-07-10" value={f.deadline} onChange={e=>setF({...f,deadline:e.target.value})}/></div>
        </div>
        <div className="auth-field">
          <label className="auth-label">指定模型（可多选）</label>
          <div className="tag-grid">{MODEL_OPTIONS.slice(0,8).map(m=><button key={m} className={`tag-pill${f.models.includes(m)?" on":""}`} onClick={()=>toggle("models",m)}>{m}</button>)}</div>
        </div>
        <div className="auth-field">
          <label className="auth-label">风格标签（可多选）</label>
          <div className="tag-grid">{DEMAND_STYLE_TAGS.map(t=><button key={t} className={`tag-pill${f.styleTags.includes(t)?" on":""}`} onClick={()=>toggle("styleTags",t)}>{t}</button>)}</div>
        </div>
        <div className="auth-field"><label className="auth-label">详细描述</label><textarea className="auth-textarea" style={{minHeight:100}} placeholder="项目背景、画面要求、参考案例、交付格式…" value={f.description} onChange={e=>setF({...f,description:e.target.value})}/></div>
        <button className="save-btn" style={{width:"100%",marginTop:4}} onClick={submit}>发布到需求广场</button>
      </div>
    </div>
  );
}

// ─── INBOX VIEW (dashboard 私信收件箱) ────────────────────────────────────────
function InboxView({conversations,onSend}){
  const [sel,setSel]=useState(conversations[0]?.peerKey||null);
  const [text,setText]=useState("");
  const active=conversations.find(c=>c.peerKey===sel);
  const peer=active?CREATORS[active.peerKey]:null;
  function send(){const t=text.trim();if(!t||!sel)return;onSend(sel,t);setText("");}
  if(conversations.length===0) return <div style={{padding:"60px 0",textAlign:"center",color:"#B8C5D6",fontSize:14}}>还没有私信。去创作者主页发起第一条合作咨询吧。</div>;
  return(
    <div className="inbox">
      <div className="inbox-list">
        {conversations.map(c=>{
          const p=CREATORS[c.peerKey];const last=c.messages[c.messages.length-1];
          return(
            <div key={c.peerKey} className={`inbox-item${sel===c.peerKey?" on":""}`} onClick={()=>setSel(c.peerKey)}>
              <div className="msg-av" style={{background:p?.color||"#6366F1",width:34,height:34,fontSize:13,borderRadius:10}}>{p?.initials||"?"}</div>
              <div style={{flex:1,minWidth:0}}>
                <div className="inbox-name">{p?.name||c.peerKey}{c.unread>0&&<span className="nav-badge" style={{position:"static"}}>{c.unread}</span>}</div>
                <div className="inbox-last">{last?.from==="me"?"你: ":""}{last?.text}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="inbox-panel">
        {!active?(
          <div className="inbox-empty">选择一个对话</div>
        ):(
          <>
            <div className="msg-modal-head">
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div className="msg-av" style={{background:peer?.color||"#6366F1"}}>{peer?.initials||"?"}</div>
                <div><div style={{fontSize:14,fontWeight:600,color:"#1B2D4F"}}>{peer?.name||active.peerKey}</div><div style={{fontSize:11.5,color:"#93A8C4"}}>@{peer?.username||""}</div></div>
              </div>
            </div>
            <div className="msg-thread">
              {active.messages.map((m,i)=>(
                <div key={i} className={`bubble-row ${m.from==="me"?"me":"peer"}`}>
                  <div className={`bubble ${m.from==="me"?"me":"peer"}`}>{m.text}<div className="bubble-ts">{m.ts}</div></div>
                </div>
              ))}
            </div>
            <div className="msg-compose">
              <textarea className="msg-input" placeholder="回复… (⌘/Ctrl + Enter 发送)" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();send();}}}/>
              <button className="msg-send" onClick={send}><Send size={15}/>发送</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── ASPECT & SORT HELPERS ───────────────────────────────────────────────────
const ASPECT_PATTERN = ["2/3","3/4","3/5","3/4","2/3","4/5","3/4","3/5","2/3","3/4","4/5","2/3"];
function getAspect(i){ return ASPECT_PATTERN[i % ASPECT_PATTERN.length]; }

// ─── APP ──────────────────────────────────────────────────────────────────────
const SORT_OPTIONS=[{key:"latest",label:"最新",Icon:Clock},{key:"trending",label:"热门",Icon:TrendingUp},{key:"complexity",label:"复杂度",Icon:Zap}];
const MODEL_OPTIONS=["Kling","Seedance","Veo","Runway","Sora","Luma","Pika","Hailuo","Wan","HunyuanVideo","CogVideoX","Mochi"];

export default function App(){
  const [page,setPage]=useState("feed");           // 'feed'|'profile'|'upload'|'login'|'register'
  const [profileKey,setProfileKey]=useState(null);
  const [selected,setSelected]=useState(null);
  const [sortBy,setSortBy]=useState("latest");
  const [filterModels,setFilterModels]=useState([]);  // empty = show all

  function toggleModel(m){
    setFilterModels(prev=>prev.includes(m)?prev.filter(x=>x!==m):[...prev,m]);
  }
  const [authUser,setAuthUser]=useState(null);
  const [showAllModels,setShowAllModels]=useState(false);
  const [conversations,setConversations]=useState(SEED_CONVERSATIONS);
  const [demands,setDemands]=useState(SEED_DEMANDS);
  const [composeKey,setComposeKey]=useState(null);
  const [dashTab,setDashTab]=useState("overview");
  const [pendingDemandId,setPendingDemandId]=useState(null);
  const unreadTotal=conversations.reduce((s,c)=>s+(c.unread||0),0);

  function openCompose(creatorKey){
    if(!authUser){setPage("login");window.scrollTo(0,0);return;}
    setComposeKey(creatorKey);
    setConversations(prev=>prev.map(c=>c.peerKey===creatorKey?{...c,unread:0}:c));
  }
  function sendMessage(peerKey,text){
    setConversations(prev=>{
      const i=prev.findIndex(c=>c.peerKey===peerKey);
      const msg={from:"me",text,ts:"刚刚"};
      if(i>=0){const c={...prev[i],messages:[...prev[i].messages,msg],lastTs:"刚刚",unread:0};return [c,...prev.filter((_,j)=>j!==i)];}
      return [{id:"c"+Date.now(),peerKey,messages:[msg],lastTs:"刚刚",unread:0},...prev];
    });
  }
  function postDemand(d){setDemands(prev=>[{...d,id:"d"+Date.now(),createdAt:"刚刚",status:"open",bids:[]},...prev]);}
  function submitBid(demandId,bid){setDemands(prev=>prev.map(x=>x.id===demandId?{...x,bids:[{...bid,id:"b"+Date.now()},...x.bids]}:x));}
  function openDashTab(t){setDashTab(t);setPage("dashboard");window.scrollTo(0,0);}
  function goDemands(id){setPendingDemandId(id||null);setPage("demands");window.scrollTo(0,0);}

  function handleLogin(user){setAuthUser(user);setDashTab("overview");setPage("dashboard");window.scrollTo(0,0);}
  function handleLogout(){setAuthUser(null);}

  function openProfile(key){setProfileKey(key);setPage("profile");window.scrollTo(0,0);}
  function goFeed(){setPage("feed");setProfileKey(null);}

  const videos=[...VIDEOS]
    .filter(v=>filterModels.length===0||filterModels.includes(v.model_type))
    .sort((a,b)=>{
      if(sortBy==="trending")return b.trending_score-a.trending_score;
      if(sortBy==="complexity")return b.cxScore-a.cxScore;
      return a.tsDay-b.tsDay;
    });

  const totalRemixes=VIDEOS.reduce((s,v)=>s+v.engagement.prompt_copies,0);

  return(
    <>
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="platform">
        {/* Header */}
        <div className="hdr">
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            {page!=="feed"&&(
              <button className="back-btn" onClick={goFeed}><ArrowLeft size={14}/>返回</button>
            )}
            <div className="logo" onClick={goFeed}><div className="logo-mark">🐾</div><div className="logo-text"><span>Magic<em>MeoW</em></span><span className="logo-sub">魔法喵呜</span></div></div>
          </div>
          <div className="hdr-right">
            {page==="feed"&&<span className="hdr-stat"><Code2 size={12}/>{fmt(totalRemixes)} remixes</span>}
            {page==="profile"&&profileKey&&(
              <span className="hdr-stat"><User size={12}/>{CREATORS[profileKey].name}</span>
            )}
            <button className={`nav-link${page==="demands"?" on":""}`} onClick={()=>goDemands()}>
              <Briefcase size={13} style={{marginRight:5,verticalAlign:"-2px"}}/>需求广场
            </button>
            {authUser&&(
              <button className="msg-icon-btn" title="私信" onClick={()=>openDashTab("messages")}>
                <MessageSquare size={16}/>
                {unreadTotal>0&&<span className="msg-dot">{unreadTotal}</span>}
              </button>
            )}
            {authUser?(
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div className="user-badge" onClick={()=>{setPage("dashboard");window.scrollTo(0,0);}}>
                  <div className="user-badge-av" style={{background:authUser.color}}>{authUser.name[0].toUpperCase()}</div>
                  <span className="user-badge-name">{authUser.name}</span>
                </div>
                <button className="btn-outline" style={{fontSize:12,padding:"5px 12px"}} onClick={handleLogout}>退出</button>
              </div>
            ):(
              <>
                <button className="btn-outline" onClick={()=>{setPage("login");window.scrollTo(0,0);}}>登录</button>
                <button className="btn-solid" onClick={()=>{setPage("register");window.scrollTo(0,0);}}>注册</button>
              </>
            )}
          </div>
        </div>

        {/* Feed */}
        {page==="feed"&&(
          <>
            <div className="ctrl">
              {SORT_OPTIONS.map(({key,label,Icon})=>(
                <button key={key} className={`pill${sortBy===key?" active":""}`} onClick={()=>setSortBy(key)}>
                  <Icon size={12}/>{label}
                </button>
              ))}
              <div className="sep"/>
              <button className="pill" style={{flexShrink:0,color:"#6366F1",borderColor:"rgba(99,102,241,.3)",fontWeight:500}}
                onClick={()=>setShowAllModels(v=>!v)}>
                {showAllModels?"收起 ▴":"模型 ▾"}
              </button>
              {filterModels.length>0&&(
                <button className="pill active" style={{background:"#6366F1",borderColor:"#6366F1",flexShrink:0}}
                  onClick={()=>setFilterModels([])}>
                  已选{filterModels.length} ×
                </button>
              )}
              {(showAllModels?MODEL_OPTIONS:MODEL_OPTIONS.slice(0,3)).map(m=>(
                <button key={m} className={`pill${filterModels.includes(m)?" active":""} ${m.toLowerCase()}`}
                  onClick={()=>toggleModel(m)}>
                  {m}
                </button>
              ))}
            </div>
            {videos.length>0?(
              <>
                <div style={{padding:"10px 20px 0",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:12,color:"#B8C5D6"}}>{videos.length} 个作品</span>
                  {filterModels.length>0&&<span style={{fontSize:12,color:"#6366F1"}}>· 已筛选 {filterModels.length} 个模型</span>}
                </div>
                <div className="collection">
                  {videos.map((v,i)=>(
                    <div key={v.id} className="col-item">
                      <VideoCard video={v} onOpen={setSelected} onViewProfile={openProfile} aspectRatio={getAspect(i)}/>
                    </div>
                  ))}
                </div>
              </>
            ):(
              <div className="empty-state">没有找到相关视频</div>
            )}
          </>
        )}

        {/* Profile */}
        {page==="profile"&&profileKey&&(
          <CreatorProfile creatorKey={profileKey} onBack={goFeed} onOpenVideo={setSelected} onMessage={openCompose}/>
        )}

        {/* Upload */}
        {page==="upload"&&<UploadPage onBack={goFeed}/>}

        {/* Auth */}
        {page==="dashboard"&&authUser&&<UserDashboard authUser={authUser} setAuthUser={setAuthUser} onGoFeed={goFeed} onOpenVideo={setSelected}
          conversations={conversations} onSendMessage={sendMessage} demands={demands} onOpenDemand={goDemands} initialTab={dashTab}/>}
        {page==="login"&&<LoginPage onRegister={()=>{setPage("register");window.scrollTo(0,0);}} onLogin={handleLogin}/>}
        {page==="register"&&<RegisterPage onLogin={handleLogin} onLoginPage={()=>{setPage("login");window.scrollTo(0,0);}}/>}

        {/* Demand Square 需求广场 */}
        {page==="demands"&&(
          <DemandsPage demands={demands} authUser={authUser}
            onBid={submitBid} onPost={postDemand}
            onNeedLogin={()=>{setPage("login");window.scrollTo(0,0);}}
            initialId={pendingDemandId}/>
        )}
      </div>

      {/* Overlay */}
      {selected&&(
        <VideoOverlay video={selected} onClose={()=>setSelected(null)} onViewProfile={openProfile} onMessage={openCompose}/>
      )}

      {/* 私信弹窗 */}
      {composeKey&&CREATORS[composeKey]&&(
        <MessageModal creator={CREATORS[composeKey]}
          conversation={conversations.find(c=>c.peerKey===composeKey)}
          onClose={()=>setComposeKey(null)}
          onSend={(t)=>sendMessage(composeKey,t)}/>
      )}
    </>
  );
}
