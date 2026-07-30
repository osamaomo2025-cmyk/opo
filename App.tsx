
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import QuickLinks from './components/QuickLinks';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import SplashScreen from './components/SplashScreen';
import LegalAssistant from './components/LegalAssistant';
import DigitalTransformation from './components/DigitalTransformation';
import LawBook from './components/LawBook';
import Departments from './components/Departments';
import CourtsByCity from './components/CourtsByCity';
import MediaCenter from './components/MediaCenter';
import LandRegistrationSection from './components/LandRegistrationSection';
import CommercialRegistrarSection from './components/CommercialRegistrarSection';
import FamilyJudiciarySection from './components/FamilyJudiciarySection';
import ForensicDepartment from './components/ForensicDepartment';
import UserProfile from './components/UserProfile';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import AdminDashboard from './components/AdminDashboard';
import LawyerPortal from './components/LawyerPortal';
import ServiceModal from './components/ServiceModal';
import SmartValuationEngine from './components/SmartValuationEngine';
import AuctionsPortal from './components/AuctionsPortal';
import BiddingRoom from './components/BiddingRoom';
import RequestTracking from './components/RequestTracking';
import VirtualCourtroom from './components/VirtualCourtroom';
import SMSPreview from './components/SMSPreview';
import CourtsHierarchy from './components/CourtsHierarchy';
import JudicialAcademy from './components/JudicialAcademy';
import EnforcementBlockScreen from './components/EnforcementBlockScreen';
import SimulationHub from './components/SimulationHub';
import SimulationController from './components/SimulationController';
import RealEstateExchange from './components/RealEstateExchange';
import ProcurementManagement from './components/ProcurementManagement';
import ResearchCenter from './components/ResearchCenter';
import ExternalVerification from './components/ExternalVerification';
import SovereignShield from './components/SovereignShield';
import StrategicPlanningUnit from './components/StrategicPlanningUnit';
import SovereignDocument from './components/SovereignDocument';
import ProsecutionSection from './components/ProsecutionSection';
import PrisonManagement from './components/PrisonManagement';
import FamilyRealEstateEngine from './components/FamilyRealEstateEngine';
import EnforcementSection from './components/EnforcementSection';
import UserActivityModal from './components/UserActivityModal';
import LegislativeLibrary from './components/LegislativeLibrary';
import LawyerServicesHome from './components/LawyerServicesHome';
import { User, CourtSession, SimulationState, ServiceRequest } from './types';
import { secureRetrieve, secureStore } from './services/encryption';
import { LanguageProvider } from './contexts/LanguageContext';
import { SERVICES } from './constants';

const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('main'); 
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [activeService, setActiveService] = useState<any>(null);
  const [activeCourtSession, setActiveCourtSession] = useState<CourtSession | null>(null);
  const [smsMessage, setSmsMessage] = useState<string | null>(null);
  const [isSystemIsolated, setIsSystemIsolated] = useState(false);
  
  // New state for Auctions
  const [activeAuctionId, setActiveAuctionId] = useState<string | null>(null);
  
  const [sim, setSim] = useState<SimulationState>({ isActive: false, currentStep: 0, caseId: 'CASE-SD-2026', history: [] });

  useEffect(() => {
    const savedUser = secureRetrieve('active_user');
    const savedRequests = secureRetrieve('service_requests');
    if (savedUser) {
      setUser(savedUser);
      if (savedUser.role === 'super_admin') setView('admin');
      if (savedUser.role === 'office_admin') setView('staff_panel');
      if (savedUser.role === 'lawyer') setView('lawyer_portal');
    }
    if (savedRequests) setRequests(savedRequests);

    const handleChangeView = (e: any) => {
      setView(e.detail);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleIsolation = (e: any) => setIsSystemIsolated(e.detail);
    const handleSms = (e: any) => setSmsMessage(e.detail);
    const handleStartSim = () => setSim({ ...sim, isActive: true, currentStep: 1 });

    window.addEventListener('changeView', handleChangeView);
    window.addEventListener('systemIsolation', handleIsolation);
    window.addEventListener('sendSMS', handleSms);
    window.addEventListener('startSimulation', handleStartSim);
    
    return () => {
      window.removeEventListener('changeView', handleChangeView);
      window.removeEventListener('systemIsolation', handleIsolation);
      window.removeEventListener('sendSMS', handleSms);
      window.removeEventListener('startSimulation', handleStartSim);
    };
  }, [sim]);

  useEffect(() => {
    if (requests.length > 0) secureStore('service_requests', requests);
  }, [requests]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    secureStore('active_user', userData);
    setIsAuthOpen(false);
    if (userData.role === 'super_admin') setView('admin');
    else if (userData.role === 'office_admin') setView('staff_panel');
    else if (userData.role === 'lawyer') setView('lawyer_portal');
    else setView('main');
  };

  const updateRequestStatus = (id: string, status: ServiceRequest['status']) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const renderView = () => {
    if (user?.status === 'blocked_enforcement') return <EnforcementBlockScreen user={user} onLogout={() => { setUser(null); localStorage.removeItem('moj_sd_active_user'); setView('main'); }} />;
    
    if (sim.isActive) {
        return <SimulationHub sim={sim} user={user} onCompleteStep={(next) => setSim({...sim, currentStep: next})} onAuthRequired={() => setIsAuthOpen(true)} onStartCourtSession={setActiveCourtSession} />;
    }

    if (activeCourtSession && user) return <VirtualCourtroom session={activeCourtSession} currentUser={user} onExit={() => setActiveCourtSession(null)} />;
    
    if (activeAuctionId && user) return <BiddingRoom auctionId={activeAuctionId} user={user} onExit={() => setActiveAuctionId(null)} />;

    switch (view) {
      case 'main': 
        return (
          <>
            <Hero onSearch={() => {}} searchQuery="" onCategorySelect={(cat) => setView(cat)} />
            <QuickLinks onNavigate={(v) => setView(v)} />
            
            {/* قسم الفرص الاستثمارية والعدلية */}
            <section className="py-12 bg-white">
              <div className="container mx-auto px-6">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-1.5 h-8 bg-justice-secondary rounded-full"></div>
                   <h3 className="text-2xl font-black text-justice-primary">الفرص الاستثمارية والعدلية</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div 
                     onClick={() => setView('auctions')}
                     className="bg-justice-dark text-white p-8 rounded-[2.5rem] relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all"
                   >
                      <div className="absolute inset-0 portal-pattern opacity-10"></div>
                      <div className="relative z-10 flex justify-between items-center">
                         <div>
                            <div className="flex items-center gap-3 mb-2">
                               <span className="text-3xl">🔨</span>
                               <h4 className="text-xl font-black">المزادات العدلية</h4>
                            </div>
                            <p className="text-sm text-white/60 font-tajawal">بيع الأصول المحجوزة والعقارات تحت إشراف القضاء.</p>
                         </div>
                         <div className="bg-red-600 px-4 py-2 rounded-xl animate-pulse">
                            <span className="text-[10px] font-black uppercase">LIVE</span>
                         </div>
                      </div>
                   </div>
                   
                   <div 
                     onClick={() => setView('procurement')}
                     className="bg-justice-accent text-justice-primary p-8 rounded-[2.5rem] border border-justice-secondary/20 relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all"
                   >
                      <div className="relative z-10 flex justify-between items-center">
                         <div>
                            <div className="flex items-center gap-3 mb-2">
                               <span className="text-3xl">📝</span>
                               <h4 className="text-xl font-black">المناقصات والعطاءات</h4>
                            </div>
                            <p className="text-sm text-gray-500 font-tajawal">بوابة المشتريات الحكومية الموحدة لوزارة العدل.</p>
                         </div>
                         <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                            <span className="text-lg">➜</span>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </section>

            <Services onServiceClick={setActiveService} />
            <LawyerServicesHome onServiceClick={setActiveService} />
            <Departments onStartService={setActiveService} />
            <LawBook />
            <CourtsByCity />
            <div className="bg-justice-accent/20 py-16">
              <MediaCenter />
            </div>
            <DigitalTransformation />
          </>
        );
      
      case 'staff_panel': return user ? <AdminDashboard user={user} requests={requests} onUpdateStatus={updateRequestStatus} /> : null;
      case 'admin': return user ? <SuperAdminDashboard user={user} /> : null;
      case 'lawyer_portal': return user ? <LawyerPortal user={user} /> : null;
      case 'lands': return <LandRegistrationSection onStartService={setActiveService} />;
      case 'tracking': return <RequestTracking onExit={() => setView('main')} />;
      case 'profile': return user ? <UserProfile user={user} requests={requests} onUpdateUser={setUser} /> : null;
      case 'commercial': return <CommercialRegistrarSection onStartService={setActiveService} onManageOffice={(off) => setView('staff_panel')} />;
      
      // المنظومة القضائية المفعلة بالكامل
      case 'courts_general': return <CourtsHierarchy onStartService={setActiveService} initialView="general" />;
      case 'courts_family': return <FamilyJudiciarySection onStartService={setActiveService} onOpenCalculator={() => setActiveService({ title: 'حاسبة المواريث', id: 'calc' })} />;
      case 'courts_enforcement': return <EnforcementSection onStartService={setActiveService} />;
      case 'prosecution': return <ProsecutionSection onStartService={setActiveService} />;
      case 'forensic': return <ForensicDepartment />;
      
      // الخدمات الجديدة المفعلة
      case 'auctions': return <AuctionsPortal onJoinAuction={(id) => { 
          if(user) setActiveAuctionId(id); 
          else { alert('يرجى تسجيل الدخول للمشاركة في المزاد'); setIsAuthOpen(true); }
      }} isAppraisalUnlocked={true} />;
      case 'procurement': return <ProcurementManagement onExit={() => setView('main')} />;

      case 'legislation': 
      case 'constitution': // تفعيل رابط الدستور ليفتح المكتبة التشريعية
        return <div className="py-20 animate-in fade-in space-y-24"><LawBook /><LegislativeLibrary /><ResearchCenter /></div>;
      
      case 'media_center': return <MediaCenter />;
      case 'verification': return <ExternalVerification onExit={() => setView('main')} />;
      case 'planning': return <StrategicPlanningUnit />;
      case 'academy': return <JudicialAcademy />;
      case 'about': return <Departments onStartService={setActiveService} />;

      default: return <div className="py-40 text-center"><button onClick={() => setView('main')} className="px-12 py-4 bg-justice-primary text-white rounded-2xl">العودة للرئيسية</button></div>;
    }
  };

  if (loading) return <SplashScreen onComplete={() => setLoading(false)} />;

  return (
    <SovereignShield>
      <div className={`min-h-screen flex flex-col font-cairo transition-all duration-1000 ${isSystemIsolated ? 'bg-red-950 grayscale-[0.8]' : 'bg-white'}`}>
        {isSystemIsolated && (
          <div className="fixed inset-0 z-[2000] flex flex-col items-center justify-center text-white pointer-events-auto bg-red-950/90 backdrop-blur-3xl animate-in fade-in">
             <div className="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center text-6xl shadow-[0_0_100px_#dc2626] animate-pulse mb-8 border-4 border-white/20">🔐</div>
             <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">النظام في وضع العزل السيادي</h2>
             <p className="text-red-200 font-tajawal max-w-md text-center leading-relaxed">تم تفعيل بروتوكول الحماية القصوى. كافة الخدمات العامة متوقفة مؤقتاً.</p>
          </div>
        )}

        {smsMessage && <SMSPreview message={smsMessage} onClose={() => setSmsMessage(null)} />}
        
        <Header 
          user={user} 
          onLoginClick={() => setIsAuthOpen(true)} 
          onLogout={() => { setUser(null); localStorage.removeItem('moj_sd_active_user'); setView('main'); }} 
          view={view} 
          setView={setView} 
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
          onNotificationsToggle={() => setIsNotifOpen(true)}
        />
        
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} view={view} setView={setView} />
        
        <main className={`flex-grow pt-24 min-h-[70vh] relative transition-all duration-500 ${isSidebarOpen ? 'lg:mr-72' : 'lg:mr-0'}`}>
            <div className={`animate-in fade-in duration-1000 ${isSystemIsolated ? 'pointer-events-none' : ''}`}>
              {renderView()}
            </div>
        </main>
        
        <Footer onLinkClick={(v) => setView(v)} />
        <LegalAssistant />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLoginSuccess={handleLogin} />
        <UserActivityModal 
          isOpen={isNotifOpen} 
          onClose={() => setIsNotifOpen(false)} 
          activities={[]} 
          requests={requests.filter(r => r.userName === user?.fullName || r.userName === user?.username)} 
          onActionClick={(id) => { 
            setIsNotifOpen(false); 
            // البحث عن الخدمة الحقيقية لتفعيل المودال بشكل صحيح
            const foundService = SERVICES.find(s => s.id === id);
            if (foundService) {
                setActiveService(foundService);
            } else {
                // Fallback إذا لم يتم العثور على الخدمة (للتنبيهات العامة)
                setActiveService({ id, title: 'خدمة إجرائية مطلوبة', category: 'admin', fee: 0, description: 'إجراء فوري مطلوب بناءً على تنبيه النظام.' });
            }
          }} 
        />
        
        {activeService && activeService.id !== 'calc' && (
          <ServiceModal 
              service={activeService} 
              onClose={() => setActiveService(null)} 
              onComplete={(formData) => { 
                  const refId = `REF-${Math.floor(10000 + Math.random() * 90000)}`; 
                  const newReq: ServiceRequest = {
                    id: refId,
                    userName: user?.fullName || 'مواطن سيادي',
                    serviceTitle: activeService.title,
                    date: new Date().toLocaleDateString('en-CA'),
                    status: 'pending',
                    category: activeService.category || 'general'
                  };
                  setRequests(prev => [newReq, ...prev]);
                  window.dispatchEvent(new CustomEvent('sendSMS', { detail: `تم اعتماد طلبك (${activeService.title}) بنجاح. رقم المرجع الموحد: ${refId}.` }));
                  setActiveService(null); 
              }} 
          />
        )}

        {activeService && activeService.id === 'calc' && (
           <div className="fixed inset-0 z-[1000] bg-white overflow-y-auto animate-in slide-in-from-bottom-20">
              <div className="p-4"><button onClick={() => setActiveService(null)} className="text-red-500 font-bold">إغلاق الحاسبة ✕</button></div>
              <FamilyRealEstateEngine />
           </div>
        )}
      </div>
    </SovereignShield>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
