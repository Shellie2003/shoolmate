
// Mock Firebase exports to disable cloud functionality for now
export const auth: any = {
    currentUser: {
        uid: 'mock-user-id',
        email: 'thomas@schoolmate.com',
        displayName: 'Thomas'
    },
    onAuthStateChanged: (callback: any) => {
        // Simuler un utilisateur connecté après un court délai
        setTimeout(() => callback({ uid: 'mock-user-id' }), 500);
        return () => {};
    },
    signOut: () => Promise.resolve()
};

export const db: any = {};

export default {};
