import { useLocalStorage } from './useLocalStorage';
import { UserStats, PerformanceData, PlanLimits, ExamType, DoubtQuery, PaymentRecord } from '@/types';

const initialStats: UserStats = {
    dailyQuizCount: 0,
    weeklyQuizCount: 0,
    dailyMockCount: 0,
    weeklyMockCount: 0,
    dailyDoubtCount: 0,
    currentPlan: 'free',
    selectedExam: null,
    performance: [],
    doubts: [],
    lastQuestionRefresh: '',
    lastMockRefresh: '',
    payments: [],
    proExpiryDate: undefined
};

const planLimits: Record<'free' | 'pro', PlanLimits> = {
    free: {
        dailyQuiz: 1,
        weeklyQuiz: 7,
        dailyMock: 1,
        weeklyMock: 7,
        dailyDoubts: 2
    },
    pro: {
        dailyQuiz: 999999,
        weeklyQuiz: 999999,
        dailyMock: 999999,
        weeklyMock: 999999,
        dailyDoubts: 999999
    }
};

export function useUserStats() {
    const [stats, setStats] = useLocalStorage<UserStats>('examBuddyStats', initialStats);
    const [lastDailyReset, setLastDailyReset] = useLocalStorage('lastDailyReset', '');
    const [lastWeeklyReset, setLastWeeklyReset] = useLocalStorage('lastWeeklyReset', '');

    const checkAndResetCounters = () => {
        const today = new Date().toDateString();
        const currentWeek = getWeekNumber(new Date());

        if (lastDailyReset !== today) {
            setStats(prev => ({
                ...prev,
                dailyQuizCount: 0,
                dailyMockCount: 0,
                dailyDoubtCount: 0,
                lastQuestionRefresh: today
            }));
            setLastDailyReset(today);
        }

        if (lastWeeklyReset !== currentWeek.toString()) {
            setStats(prev => ({
                ...prev,
                weeklyQuizCount: 0,
                weeklyMockCount: 0,
                lastMockRefresh: currentWeek.toString()
            }));
            setLastWeeklyReset(currentWeek.toString());
        }
    };

    const getWeekNumber = (date: Date): number => {
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
        return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
    };

    const updateQuizCount = () => {
        setStats(prev => ({
            ...prev,
            dailyQuizCount: prev.dailyQuizCount + 1,
            weeklyQuizCount: prev.weeklyQuizCount + 1
        }));
    };

    const updateMockCount = () => {
        setStats(prev => ({
            ...prev,
            dailyMockCount: prev.dailyMockCount + 1,
            weeklyMockCount: prev.weeklyMockCount + 1
        }));
    };

    const addPerformance = (performance: PerformanceData) => {
        setStats(prev => ({
            ...prev,
            performance: [...prev.performance.slice(-49), performance]
        }));
    };

    const getCurrentLimits = (): PlanLimits => planLimits[stats.currentPlan];
    const canTakeQuiz = (): boolean => stats.currentPlan === 'pro' || stats.dailyQuizCount < getCurrentLimits().dailyQuiz;
    const canTakeMock = (): boolean => stats.currentPlan === 'pro' || stats.dailyMockCount < getCurrentLimits().dailyMock;
    const canAskDoubt = (): boolean => stats.currentPlan === 'pro' || stats.dailyDoubtCount < getCurrentLimits().dailyDoubts;
    const selectExam = (examType: ExamType) => setStats(prev => ({ ...prev, selectedExam: examType }));

    const addDoubt = (doubt: DoubtQuery) => {
        setStats(prev => ({
            ...prev,
            doubts: [doubt, ...prev.doubts.slice(0, 49)],
            dailyDoubtCount: prev.dailyDoubtCount + 1
        }));
    };

    const addPayment = (payment: PaymentRecord) => {
        setStats(prev => ({
            ...prev,
            payments: [...(prev.payments || []), payment]
        }));
    };

    const upgradeToPro = (expiryDate?: number) => {
        setStats(prev => ({
            ...prev,
            currentPlan: 'pro',
            proExpiryDate: expiryDate
        }));
    };

    const checkProExpiry = () => {
        if (stats.currentPlan === 'pro' && stats.proExpiryDate && stats.proExpiryDate < Date.now()) {
            setStats(prev => ({
                ...prev,
                currentPlan: 'free',
                proExpiryDate: undefined
            }));
        }
    };

    const getPerformanceAnalytics = () => {
        const performance = stats.performance || [];
        if (performance.length === 0) {
            return {
                predictedScore: 0,
                overallAccuracy: 0,
                totalQuestions: 0,
                improvementTrend: 'stable',
                weakAreas: [],
                confidenceLevel: 0
            };
        }

        let totalCorrect = 0;
        let totalQuestions = 0;
        const accuracies = performance.map(p => p.accuracy);
        const subjectPerformance: Record<string, { correct: number, total: number }> = {};

        performance.forEach(p => {
            totalCorrect += p.score;
            totalQuestions += p.total;
            Object.entries(p.subjectPerformance || {}).forEach(([subject, data]) => {
                if (!subjectPerformance[subject]) subjectPerformance[subject] = { correct: 0, total: 0 };
                subjectPerformance[subject].correct += data.correct;
                subjectPerformance[subject].total += data.total;
            });
        });

        const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

        const weakAreas = Object.entries(subjectPerformance)
            .map(([subject, data]) => ({ subject, accuracy: data.total > 0 ? (data.correct / data.total) * 100 : 0 }))
            .filter(s => s.accuracy < 60)
            .map(s => s.subject);

        const recencyBias = 0.6;
        const weightedAvg = accuracies.reduce((acc, val, i) => acc + val * Math.pow(recencyBias, accuracies.length - 1 - i), 0) / 
                            accuracies.reduce((acc, _, i) => acc + Math.pow(recencyBias, i), 0);

        let trend = 'stable';
        if (accuracies.length >= 5) {
            const recentSlice = accuracies.slice(-3);
            const olderSlice = accuracies.slice(0, accuracies.length - 3);
            const recentAvg = recentSlice.reduce((a, b) => a + b, 0) / recentSlice.length;
            const olderAvg = olderSlice.reduce((a, b) => a + b, 0) / olderSlice.length;
            if (recentAvg > olderAvg + 7) trend = 'improving';
            else if (recentAvg < olderAvg - 7) trend = 'declining';
        }

        const examAdjustments: Record<ExamType, number> = {
            'jee-advanced': -8, 'neet': -2, 'jee-mains': -4, 'sat': 3, 'cuet': 1, 'cat': -5, 'gate': -6, 'upsc': -10
        };
        const examAdjustment = stats.selectedExam ? examAdjustments[stats.selectedExam] : 0;
        
        let predictedScore = weightedAvg + examAdjustment;
        if (trend === 'improving') predictedScore += 5;
        else if (trend === 'declining') predictedScore -= 5;

        const confidenceLevel = Math.min(100, Math.round(performance.length * 2.5 + (overallAccuracy / 5)));

        return {
            predictedScore: Math.min(100, Math.max(30, Math.round(predictedScore))),
            overallAccuracy,
            totalQuestions,
            improvementTrend: trend,
            weakAreas,
            confidenceLevel
        };
    };

    return {
        stats,
        checkAndResetCounters,
        updateQuizCount,
        updateMockCount,
        addPerformance,
        getCurrentLimits,
        canTakeQuiz,
        canTakeMock,
        canAskDoubt,
        selectExam,
        addDoubt,
        getPerformanceAnalytics,
        addPayment,
        upgradeToPro,
        checkProExpiry,
        refreshQuestions: () => setStats(prev => ({ ...prev, lastQuestionRefresh: new Date().toDateString() })),
        refreshMockQuestions: () => setStats(prev => ({ ...prev, lastMockRefresh: Math.ceil((new Date().getTime() - new Date(new Date().getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000)).toString() }))
    };
}
