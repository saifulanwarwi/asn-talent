




import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardPage } from './components/pages/DashboardPage';
import { TalentGridPage } from './components/pages/TalentGridPage';
import { EmployeeListPage } from './components/pages/EmployeeListPage';
import { AiAssistantPage } from './components/pages/AiAssistantPage';
import { PositionsPage } from './components/pages/PositionsPage';
import { CalendarPage } from './components/pages/CalendarPage';
import { DataManagementPage } from './components/pages/DataManagementPage';
import { AssessmentPortalPage } from './components/pages/AssessmentPortalPage';
import { AssessmentManagementPage } from './components/pages/AssessmentManagementPage';
import { AiAnalysisPage } from './components/pages/AiAnalysisPage';
import { LoginModal } from './components/auth/LoginModal';
import { Page, Employee, Kinerja, Potensi, Position, Question, PotentialQuestion, CompetencyType, PotentialQuestionType, UserRole } from './types';
import { getTalentBox } from './utils/helpers';


export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  
  // =================================================================================
  // DATA PERSISTENCE: State is loaded from localStorage on initial load.
  // This ensures that all data entered by admins is preserved across sessions,
  // even when the browser is closed or the device is turned off.
  // =================================================================================
  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
        const savedEmployees = localStorage.getItem('asn_talent_employees');
        // If saved data exists, parse it. Otherwise, start with an empty array.
        return savedEmployees ? JSON.parse(savedEmployees) : [];
    } catch (error) {
        console.error("Gagal memuat data pegawai dari localStorage", error);
        return [];
    }
  });

  const [positions, setPositions] = useState<Position[]>(() => {
    try {
        const savedPositions = localStorage.getItem('asn_talent_positions');
        return savedPositions ? JSON.parse(savedPositions) : [];
    } catch (error) {
        console.error("Gagal memuat data jabatan dari localStorage", error);
        return [];
    }
  });
  
  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
        const savedQuestions = localStorage.getItem('asn_talent_questions');
        return savedQuestions ? JSON.parse(savedQuestions) : [];
    } catch (error) {
        console.error("Gagal memuat data pertanyaan dari localStorage", error);
        return [];
    }
  });
  
  const [potentialQuestions, setPotentialQuestions] = useState<PotentialQuestion[]>(() => {
    try {
        const savedQuestions = localStorage.getItem('asn_talent_potential_questions');
        return savedQuestions ? JSON.parse(savedQuestions) : [];
    } catch (error) {
        console.error("Gagal memuat data pertanyaan potensi dari localStorage", error);
        return [];
    }
  });


  const [userRole, setUserRole] = useState<UserRole>(() => {
    try {
        const savedUserRole = localStorage.getItem('asn_talent_userRole');
        return savedUserRole ? JSON.parse(savedUserRole) : 'User';
    } catch (error) {
        console.error("Gagal memuat peran pengguna dari localStorage", error);
        return 'User';
    }
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  // =================================================================================
  // DATA SAVING: useEffect hooks automatically save state changes to localStorage.
  // This guarantees that any modification to the data is immediately persisted.
  // =================================================================================
  useEffect(() => {
    try {
        localStorage.setItem('asn_talent_employees', JSON.stringify(employees));
    } catch (error) {
        // Handle potential storage errors (e.g., storage full)
        console.error("Gagal menyimpan data pegawai ke localStorage", error);
    }
  }, [employees]);

  useEffect(() => {
    try {
        localStorage.setItem('asn_talent_positions', JSON.stringify(positions));
    } catch (error) {
        console.error("Gagal menyimpan data jabatan ke localStorage", error);
    }
  }, [positions]);

  useEffect(() => {
    try {
        localStorage.setItem('asn_talent_questions', JSON.stringify(questions));
    } catch (error) {
        console.error("Gagal menyimpan data pertanyaan dari localStorage", error);
    }
  }, [questions]);
  
  useEffect(() => {
    try {
        localStorage.setItem('asn_talent_potential_questions', JSON.stringify(potentialQuestions));
    } catch (error) {
        console.error("Gagal menyimpan data pertanyaan potensi ke localStorage", error);
    }
  }, [potentialQuestions]);

  useEffect(() => {
    try {
        localStorage.setItem('asn_talent_userRole', JSON.stringify(userRole));
    } catch (error) {
        console.error("Gagal menyimpan peran pengguna ke localStorage", error);
    }
  }, [userRole]);

  // Effect to automatically re-number competency questions
  useEffect(() => {
    const renumberQuestions = (list: Question[]) => {
      const typeCounters: Record<CompetencyType, number> = {
        'technical': 1,
        'managerial': 1,
        'socio-cultural': 1,
      };
      const sortedList = [...list].sort((a, b) => a.id - b.id);
      return sortedList.map(q => ({
        ...q,
        number: typeCounters[q.type]++
      }));
    };

    const sortedCurrent = [...questions].sort((a, b) => a.id - b.id);
    const renumbered = renumberQuestions(sortedCurrent);

    if (JSON.stringify(sortedCurrent) !== JSON.stringify(renumbered)) {
      setQuestions(renumbered);
    }
  }, [questions]);

  // Effect to automatically re-number potential questions
  useEffect(() => {
    const renumberPotentialQuestions = (list: PotentialQuestion[]) => {
      const typeCounters: Record<PotentialQuestionType, number> = {
        'psikotest': 1,
        'leadership': 1,
      };
      const sortedList = [...list].sort((a, b) => a.id - b.id);
      return sortedList.map(q => ({
        ...q,
        number: typeCounters[q.type]++
      }));
    };

    const sortedCurrent = [...potentialQuestions].sort((a, b) => a.id - b.id);
    const renumbered = renumberPotentialQuestions(sortedCurrent);

    if (JSON.stringify(sortedCurrent) !== JSON.stringify(renumbered)) {
      setPotentialQuestions(renumbered);
    }
  }, [potentialQuestions]);

  const handleLogin = (password: string): boolean => {
    if (password === 'superadmin') {
      setUserRole('Super Admin');
      setIsLoginModalOpen(false);
      return true;
    }
    if (password === 'admin123') {
      setUserRole('Admin');
      setIsLoginModalOpen(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUserRole('User');
    // if on admin-only page, redirect to dashboard
    if (activePage === 'data-management' || activePage === 'assessment-management' || activePage === 'ai-analysis') {
      setActivePage('dashboard');
    }
  };

  const handleAddEmployee = (newEmployeeData: Omit<Employee, 'id' | 'box'>) => {
    setEmployees(prev => {
        const maxId = prev.reduce((max, emp) => Math.max(emp.id, max), 0);
        const newEmployee: Employee = {
          ...newEmployeeData,
          id: maxId + 1,
          box: getTalentBox(newEmployeeData.kinerja, newEmployeeData.potensi),
        };
        return [...prev, newEmployee];
    });
  };
  
  const handleUpdateEmployee = (updatedEmployee: Employee) => {
      const employeeWithBox: Employee = {
          ...updatedEmployee,
          box: getTalentBox(updatedEmployee.kinerja, updatedEmployee.potensi)
      };
      setEmployees(prev => prev.map(emp => emp.id === employeeWithBox.id ? employeeWithBox : emp));
  };


  const handleDeleteEmployee = (employeeId: number) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
  };

  const handleAddPosition = (newPositionData: { title: string; isCritical: boolean }) => {
    setPositions(prev => {
        const maxId = prev.reduce((max, pos) => Math.max(pos.id, max), 0);
        const newPosition: Position = {
          ...newPositionData,
          id: maxId + 1,
          isDefault: false,
          successionPlan: { readyNow: [], ready1Year: [], ready2Years: [] }
        };
        return [...prev, newPosition];
    });
  };

  const handleDeletePosition = (positionId: number) => {
     if (window.confirm('Apakah Anda yakin ingin menghapus jabatan ini?')) {
        setPositions(prev => prev.filter(pos => pos.id !== positionId));
    }
  };
  
  const handleUpdatePosition = (positionId: number, isCritical: boolean) => {
    setPositions(prev => prev.map(pos => pos.id === positionId ? { ...pos, isCritical } : pos));
  };
  
  const handleAddQuestion = (newQuestion: Omit<Question, 'id' | 'number'>) => {
    setQuestions(prev => {
        const maxId = prev.reduce((max, q) => Math.max(q.id, max), 0);
        // Number will be added by the useEffect hook
        return [...prev, { ...newQuestion, id: maxId + 1, number: 0 }];
    });
  };

  const handleUpdateQuestion = (updatedQuestion: Question) => {
    setQuestions(prev => prev.map(q => q.id === updatedQuestion.id ? updatedQuestion : q));
  };

  const handleDeleteQuestion = (questionId: number) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
  };
  
  const handleAddPotentialQuestion = (newQuestion: Omit<PotentialQuestion, 'id' | 'number'>) => {
    setPotentialQuestions(prev => {
        const maxId = prev.reduce((max, q) => Math.max(q.id, max), 0);
        // Number will be added by the useEffect hook
        return [...prev, { ...newQuestion, id: maxId + 1, number: 0 }];
    });
  };

  const handleUpdatePotentialQuestion = (updatedQuestion: PotentialQuestion) => {
    setPotentialQuestions(prev => prev.map(q => q.id === updatedQuestion.id ? updatedQuestion : q));
  };

  const handleDeletePotentialQuestion = (questionId: number) => {
    setPotentialQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const handleCompetencyUpdate = (nip: string, scores: Partial<{ technical: number; managerial: number; socioCultural: number }>) => {
    setEmployees(prev => prev.map(emp => {
        if (emp.nip === nip) {
            // 1. Merge new scores with existing ones
            const updatedCompetencies = {
                ...emp.competencies,
                ...scores
            };
            // 2. Set completion flags
            const updatedCompletedTests = { ...emp.completedTests };
            if (scores.technical !== undefined) updatedCompletedTests.technical = true;
            if (scores.managerial !== undefined) updatedCompletedTests.managerial = true;
            if (scores.socioCultural !== undefined) updatedCompletedTests.socioCultural = true;

            let newKinerja = emp.kinerja; // Default to existing performance

            // 3. Only recalculate Kinerja if all three competency scores are present
            if (
                updatedCompetencies.technical !== undefined &&
                updatedCompetencies.managerial !== undefined &&
                updatedCompetencies.socioCultural !== undefined
            ) {
                const averageScore = (updatedCompetencies.technical + updatedCompetencies.managerial + updatedCompetencies.socioCultural) / 3;

                if (averageScore >= 85) {
                    newKinerja = Kinerja.DI_ATAS_EKSPEKTASI;
                } else if (averageScore >= 70) {
                    newKinerja = Kinerja.SESUAI_EKSPEKTASI;
                } else {
                    newKinerja = Kinerja.DI_BAWAH_EKSPEKTASI;
                }
            }

            // 4. Create the updated employee object
            const updatedEmployee = {
                ...emp,
                competencies: updatedCompetencies,
                completedTests: updatedCompletedTests,
                kinerja: newKinerja,
            };
            
            // 5. Recalculate the box number
            return {
                ...updatedEmployee,
                box: getTalentBox(updatedEmployee.kinerja, updatedEmployee.potensi)
            };
        }
        return emp;
    }));
  };
  
  const handlePotentialUpdate = (nip: string, data: Partial<{ psikotest: number; leadership: number; presentation: number; targetPosition: string }>) => {
    setEmployees(prev => prev.map(emp => {
        if (emp.nip === nip) {
            const updatedPotentialScores = { ...emp.potentialScores, ...data };
            const updatedCompletedTests = { ...emp.completedTests };
            let updatedPotentialHistory = [...(emp.potentialHistory || [])]; // Initialize if undefined
            const currentYear = new Date().getFullYear();

            if (data.psikotest !== undefined) {
                updatedCompletedTests.psikotest = true;
                updatedPotentialHistory.push({ year: currentYear, type: 'Psikotes', score: data.psikotest });
            }
            if (data.leadership !== undefined) {
                updatedCompletedTests.leadership = true;
                updatedPotentialHistory.push({ year: currentYear, type: 'Tes Kepemimpinan', score: data.leadership });
            }
            if (data.presentation !== undefined) {
                updatedCompletedTests.presentation = true;
                updatedPotentialHistory.push({ year: currentYear, type: 'Presentasi Program', score: data.presentation });
            }

            const updatedTargetPosition = data.targetPosition || emp.targetPosition;

            let newPotensi = emp.potensi; // Default to existing potential
            let newPotentialScore = emp.potentialScore; // Default to existing score

            // Only recalculate potential if all three scores are present
            if (
                updatedPotentialScores.psikotest !== undefined &&
                updatedPotentialScores.leadership !== undefined &&
                updatedPotentialScores.presentation !== undefined
            ) {
                // Perhitungan rata-rata tertimbang (Psikotes 40%, Kepemimpinan 40%, Presentasi 20%)
                const weightedScore =
                    (updatedPotentialScores.psikotest * 0.4) +
                    (updatedPotentialScores.leadership * 0.4) +
                    (updatedPotentialScores.presentation * 0.2);

                newPotentialScore = weightedScore;

                if (weightedScore >= 85) {
                    newPotensi = Potensi.TINGGI;
                } else if (weightedScore >= 70) {
                    newPotensi = Potensi.MENENGAH;
                } else {
                    newPotensi = Potensi.RENDAH;
                }
            }

            const updatedEmployee = { 
                ...emp, 
                potentialScores: updatedPotentialScores,
                targetPosition: updatedTargetPosition,
                potensi: newPotensi,
                potentialScore: newPotentialScore,
                completedTests: updatedCompletedTests,
                potentialHistory: updatedPotentialHistory,
            };
            
            // Recalculate box after potential might have changed
            return {
                ...updatedEmployee,
                box: getTalentBox(updatedEmployee.kinerja, updatedEmployee.potensi)
            };
        }
        return emp;
    }));
  };


  const handleRegisterAssessee = (userData: any) => {
    const existingEmployee = employees.find(e => e.nip === userData.nip);
    if (existingEmployee) {
        // Update data peserta yang sudah ada
        const updatedEmployee = { 
            ...existingEmployee, 
            ...userData, 
            lastEducation: userData.lastEducation, // Pastikan field ini diupdate
            potentialHistory: existingEmployee.potentialHistory || [],
        };
        handleUpdateEmployee(updatedEmployee);
        return { nip: updatedEmployee.nip, name: updatedEmployee.name };
    } else {
        // Tambah sebagai pegawai/peserta baru dengan nilai default
        const newEmployeeData: Omit<Employee, 'id' | 'box'> = {
            ...userData,
            pangkat: userData.pangkat || '',
            photoUrl: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(userData.name)}`,
            kinerja: Kinerja.SESUAI_EKSPEKTASI, // Default
            potensi: Potensi.MENENGAH, // Default
            email: userData.email || `${userData.nip}@example.com`,
            phone: userData.phone || '',
            lastPromotion: new Date().toISOString().split('T')[0],
            dateOfBirth: userData.dateOfBirth || '1990-01-01',
            lastEducation: userData.lastEducation,
            competencies: { technical: 0, managerial: 0, socioCultural: 0 },
            potentialScore: 0,
            education: [],
            careerHistory: [],
            performanceHistory: [],
            developmentHistory: [],
            potentialHistory: [],
        };

        const maxId = employees.reduce((max, emp) => Math.max(emp.id, max), 0);
        const employeeToAdd: Employee = {
            ...newEmployeeData,
            id: maxId + 1,
            box: getTalentBox(newEmployeeData.kinerja, newEmployeeData.potensi),
        };
        setEmployees(prev => [...prev, employeeToAdd]);
        return { nip: employeeToAdd.nip, name: employeeToAdd.name };
    }
  };

  const handleResetData = () => {
    if (window.confirm('APAKAH ANDA YAKIN? Tindakan ini akan menghapus SEMUA data (pegawai, jabatan, dan seluruh bank soal) dan mengembalikan aplikasi ke kondisi awal. Tindakan ini tidak dapat dibatalkan.')) {
      setEmployees([]);
      setPositions([]);
      setQuestions([]);
      setPotentialQuestions([]);
      alert('Data aplikasi berhasil di-reset.');
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardPage setActivePage={setActivePage} employees={employees} positions={positions} userRole={userRole} onLoginClick={() => setIsLoginModalOpen(true)} />;
      case 'talent-grid': return <TalentGridPage employees={employees} onDeleteEmployee={handleDeleteEmployee} onAddEmployee={handleAddEmployee} onUpdateEmployee={handleUpdateEmployee} userRole={userRole} />;
      case 'employees': return <EmployeeListPage employees={employees} setEmployees={setEmployees} onAddEmployee={handleAddEmployee} onDeleteEmployee={handleDeleteEmployee} onUpdateEmployee={handleUpdateEmployee} userRole={userRole} />;
      case 'positions': return <PositionsPage positions={positions} userRole={userRole} onAddPosition={handleAddPosition} onDeletePosition={handleDeletePosition} onUpdatePosition={handleUpdatePosition} />;
      case 'calendar': return <CalendarPage employees={employees} />;
      case 'ai-assistant': return <AiAssistantPage employees={employees} positions={positions} />;
      case 'data-management': return <DataManagementPage 
          setActivePage={setActivePage} 
          userRole={userRole}
          employees={employees} 
          positions={positions} 
          questions={questions}
          potentialQuestions={potentialQuestions}
          setEmployees={setEmployees} 
          setPositions={setPositions}
          setQuestions={setQuestions}
          setPotentialQuestions={setPotentialQuestions}
          onResetData={handleResetData}
        />;
      case 'assessment-portal': return <AssessmentPortalPage questions={questions} potentialQuestions={potentialQuestions} positions={positions} employees={employees} onRegister={handleRegisterAssessee} onCompetencyComplete={handleCompetencyUpdate} onPotentialComplete={handlePotentialUpdate} userRole={userRole} />;
      case 'assessment-management': return <AssessmentManagementPage questions={questions} potentialQuestions={potentialQuestions} onAddQuestion={handleAddQuestion} onUpdateQuestion={handleUpdateQuestion} onDeleteQuestion={handleDeleteQuestion} onAddPotentialQuestion={handleAddPotentialQuestion} onUpdatePotentialQuestion={handleUpdatePotentialQuestion} onDeletePotentialQuestion={handleDeletePotentialQuestion} userRole={userRole} setActivePage={setActivePage} />;
      case 'ai-analysis': return <AiAnalysisPage employees={employees} positions={positions} userRole={userRole} setActivePage={setActivePage} />;
      default: return <DashboardPage setActivePage={setActivePage} employees={employees} positions={positions} userRole={userRole} onLoginClick={() => setIsLoginModalOpen(true)} />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activePage={activePage} setActivePage={setActivePage} userRole={userRole} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activePage={activePage} />
        <main className="flex-1 p-6 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
      {isLoginModalOpen && (
        <LoginModal
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
};
