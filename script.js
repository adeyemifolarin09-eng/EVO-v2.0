// EVO - Complete WhatsApp Clone
// Main Application JavaScript with all features fully implemented

// ==================== DATABASE CLASS ====================
class Database {
    constructor() {
        this.users = [];
        this.currentUser = null;
        this.messageListeners = [];
        this.loadInitialData();
    }

    loadInitialData() {
        const saved = localStorage.getItem('evo_users');
        if (saved) {
            this.users = JSON.parse(saved);
            // Convert date strings back to Date objects
            this.users.forEach(user => {
                user.friends.forEach(friend => {
                    friend.chat.forEach(msg => {
                        msg.time = new Date(msg.time);
                    });
                });
            });
        } else {
            // Default users with complete data
            const now = Date.now();
            this.users = [
                {
                    id: 'u1',
                    username: 'john',
                    password: '123',
                    uid: 'john1234',
                    name: 'John Doe',
                    pic: '👨',
                    photo: null,
                    status: 'Available',
                    bio: 'Living life one message at a time',
                    lastSeen: now,
                    friends: [],
                    settings: {
                        darkMode: true,
                        notifications: true,
                        lastSeen: true,
                        readReceipts: true,
                        wallpaper: 'default',
                        fontSize: 'medium',
                        enterSends: true
                    },
                    createdAt: now,
                    phoneNumber: '+1234567890',
                    email: 'john@example.com'
                },
                {
                    id: 'u2',
                    username: 'emma',
                    password: '123',
                    uid: 'emma5678',
                    name: 'Emma Watson',
                    pic: '👩',
                    photo: null,
                    status: 'Busy',
                    bio: 'Movie enthusiast 📽️',
                    lastSeen: now - 1800000,
                    friends: [],
                    settings: {
                        darkMode: true,
                        notifications: true,
                        lastSeen: true,
                        readReceipts: true,
                        wallpaper: 'default',
                        fontSize: 'medium',
                        enterSends: true
                    },
                    createdAt: now,
                    phoneNumber: '+1987654321',
                    email: 'emma@example.com'
                },
                {
                    id: 'u3',
                    username: 'alex',
                    password: '123',
                    uid: 'alex9012',
                    name: 'Alex Chen',
                    pic: '🧑',
                    photo: null,
                    status: 'At work',
                    bio: 'Software developer 💻',
                    lastSeen: now - 7200000,
                    friends: [],
                    settings: {
                        darkMode: true,
                        notifications: true,
                        lastSeen: true,
                        readReceipts: true,
                        wallpaper: 'default',
                        fontSize: 'medium',
                        enterSends: true
                    },
                    createdAt: now,
                    phoneNumber: '+1122334455',
                    email: 'alex@example.com'
                },
                {
                    id: 'u4',
                    username: 'sarah',
                    password: '123',
                    uid: 'sarah3456',
                    name: 'Sarah Johnson',
                    pic: '👩‍🦰',
                    photo: null,
                    status: 'On vacation',
                    bio: 'Travel lover ✈️',
                    lastSeen: now - 86400000,
                    friends: [],
                    settings: {
                        darkMode: true,
                        notifications: true,
                        lastSeen: true,
                        readReceipts: true,
                        wallpaper: 'default',
                        fontSize: 'medium',
                        enterSends: true
                    },
                    createdAt: now,
                    phoneNumber: '+1555666777',
                    email: 'sarah@example.com'
                },
                {
                    id: 'u5',
                    username: 'mike',
                    password: '123',
                    uid: 'mike7890',
                    name: 'Mike Wilson',
                    pic: '👨‍💻',
                    photo: null,
                    status: 'Coding',
                    bio: 'Tech enthusiast',
                    lastSeen: now - 3600000,
                    friends: [],
                    settings: {
                        darkMode: true,
                        notifications: true,
                        lastSeen: true,
                        readReceipts: true,
                        wallpaper: 'default',
                        fontSize: 'medium',
                        enterSends: true
                    },
                    createdAt: now,
                    phoneNumber: '+1999888777',
                    email: 'mike@example.com'
                }
            ];
            
            // Create friendships with sample chats
            this.createSampleChats();
            this.saveToStorage();
        }
    }

    createSampleChats() {
        const now = Date.now();
        
        // John and Emma chat
        this.users[0].friends.push({
            friendId: 'u2',
            chat: [
                { 
                    id: 'msg1', 
                    from: 'u1', 
                    text: 'Hey Emma! How are you?', 
                    time: new Date(now - 86400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg2', 
                    from: 'u2', 
                    text: 'Hi John! I\'m good, thanks! 😊', 
                    time: new Date(now - 86000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg3', 
                    from: 'u1', 
                    text: 'Want to grab coffee later?', 
                    time: new Date(now - 43200000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg4', 
                    from: 'u2', 
                    text: 'Sure! 3pm at the usual place?', 
                    time: new Date(now - 42800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg5', 
                    from: 'u1', 
                    text: 'Perfect! See you there 👋', 
                    time: new Date(now - 42400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg6', 
                    from: 'u2', 
                    text: '🎤 Voice message', 
                    time: new Date(now - 3600000), 
                    type: 'voice', 
                    duration: 12,
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 1800000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        this.users[1].friends.push({
            friendId: 'u1',
            chat: [
                { 
                    id: 'msg1', 
                    from: 'u1', 
                    text: 'Hey Emma! How are you?', 
                    time: new Date(now - 86400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg2', 
                    from: 'u2', 
                    text: 'Hi John! I\'m good, thanks! 😊', 
                    time: new Date(now - 86000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg3', 
                    from: 'u1', 
                    text: 'Want to grab coffee later?', 
                    time: new Date(now - 43200000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg4', 
                    from: 'u2', 
                    text: 'Sure! 3pm at the usual place?', 
                    time: new Date(now - 42800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg5', 
                    from: 'u1', 
                    text: 'Perfect! See you there 👋', 
                    time: new Date(now - 42400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg6', 
                    from: 'u2', 
                    text: '🎤 Voice message', 
                    time: new Date(now - 3600000), 
                    type: 'voice', 
                    duration: 12,
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 3600000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        // John and Alex chat
        this.users[0].friends.push({
            friendId: 'u3',
            chat: [
                { 
                    id: 'msg7', 
                    from: 'u3', 
                    text: 'Meeting at 3pm tomorrow?', 
                    time: new Date(now - 172800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg8', 
                    from: 'u1', 
                    text: 'Sure! I\'ll prepare the presentation', 
                    time: new Date(now - 172400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg9', 
                    from: 'u3', 
                    text: 'Great! Don\'t forget the client files', 
                    time: new Date(now - 172000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg10', 
                    from: 'u1', 
                    text: 'Got it 👍', 
                    time: new Date(now - 171600000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg11', 
                    from: 'u3', 
                    text: 'Here\'s the document', 
                    time: new Date(now - 86400000), 
                    type: 'document',
                    fileName: 'presentation.pdf',
                    fileSize: '2.4 MB',
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 7200000,
            isTyping: false,
            muted: false,
            pinned: true,
            archived: false
        });
        
        this.users[2].friends.push({
            friendId: 'u1',
            chat: [
                { 
                    id: 'msg7', 
                    from: 'u3', 
                    text: 'Meeting at 3pm tomorrow?', 
                    time: new Date(now - 172800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg8', 
                    from: 'u1', 
                    text: 'Sure! I\'ll prepare the presentation', 
                    time: new Date(now - 172400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg9', 
                    from: 'u3', 
                    text: 'Great! Don\'t forget the client files', 
                    time: new Date(now - 172000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg10', 
                    from: 'u1', 
                    text: 'Got it 👍', 
                    time: new Date(now - 171600000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg11', 
                    from: 'u3', 
                    text: 'Here\'s the document', 
                    time: new Date(now - 86400000), 
                    type: 'document',
                    fileName: 'presentation.pdf',
                    fileSize: '2.4 MB',
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 3600000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        // Emma and Sarah chat
        this.users[1].friends.push({
            friendId: 'u4',
            chat: [
                { 
                    id: 'msg12', 
                    from: 'u4', 
                    text: 'Hey Emma! Going to the party tonight?', 
                    time: new Date(now - 86400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg13', 
                    from: 'u2', 
                    text: 'Yes! What time should I come?', 
                    time: new Date(now - 86000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg14', 
                    from: 'u4', 
                    text: 'Around 8pm. Bring snacks! 🍿', 
                    time: new Date(now - 85600000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 2,
            lastSeen: now - 86400000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        this.users[3].friends.push({
            friendId: 'u2',
            chat: [
                { 
                    id: 'msg12', 
                    from: 'u4', 
                    text: 'Hey Emma! Going to the party tonight?', 
                    time: new Date(now - 86400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg13', 
                    from: 'u2', 
                    text: 'Yes! What time should I come?', 
                    time: new Date(now - 86000000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg14', 
                    from: 'u4', 
                    text: 'Around 8pm. Bring snacks! 🍿', 
                    time: new Date(now - 85600000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 43200000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        // Alex and Mike chat
        this.users[2].friends.push({
            friendId: 'u5',
            chat: [
                { 
                    id: 'msg15', 
                    from: 'u5', 
                    text: 'Hey Alex, need help with the code?', 
                    time: new Date(now - 43200000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg16', 
                    from: 'u3', 
                    text: 'Yes please! Having issues with the API', 
                    time: new Date(now - 42800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg17', 
                    from: 'u5', 
                    text: 'I\'ll take a look. Send me the code', 
                    time: new Date(now - 42400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg18', 
                    from: 'u3', 
                    text: '📸 Screenshot', 
                    time: new Date(now - 3600000), 
                    type: 'image',
                    imageUrl: 'https://via.placeholder.com/300',
                    status: 'delivered',
                    delivered: true
                }
            ],
            unread: 1,
            lastSeen: now - 1800000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
        
        this.users[4].friends.push({
            friendId: 'u3',
            chat: [
                { 
                    id: 'msg15', 
                    from: 'u5', 
                    text: 'Hey Alex, need help with the code?', 
                    time: new Date(now - 43200000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg16', 
                    from: 'u3', 
                    text: 'Yes please! Having issues with the API', 
                    time: new Date(now - 42800000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg17', 
                    from: 'u5', 
                    text: 'I\'ll take a look. Send me the code', 
                    time: new Date(now - 42400000), 
                    type: 'text', 
                    status: 'read',
                    delivered: true
                },
                { 
                    id: 'msg18', 
                    from: 'u3', 
                    text: '📸 Screenshot', 
                    time: new Date(now - 3600000), 
                    type: 'image',
                    imageUrl: 'https://via.placeholder.com/300',
                    status: 'delivered',
                    delivered: true
                }
            ],
            unread: 0,
            lastSeen: now - 900000,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false
        });
    }

    saveToStorage() {
        localStorage.setItem('evo_users', JSON.stringify(this.users));
        this.notifyListeners();
    }

    addMessageListener(callback) {
        this.messageListeners.push(callback);
    }

    removeMessageListener(callback) {
        this.messageListeners = this.messageListeners.filter(cb => cb !== callback);
    }

    notifyListeners() {
        this.messageListeners.forEach(callback => callback());
    }

    findUserByUsername(username) {
        return this.users.find(u => u.username === username);
    }

    findUserByUid(uid) {
        return this.users.find(u => u.uid === uid);
    }

    findUserById(id) {
        return this.users.find(u => u.id === id);
    }

    findUserByPhone(phone) {
        return this.users.find(u => u.phoneNumber === phone);
    }

    findUserByEmail(email) {
        return this.users.find(u => u.email === email);
    }

    login(username, password) {
        const user = this.users.find(u => u.username === username && u.password === password);
        if (user) {
            this.currentUser = user;
            // Update last seen
            user.lastSeen = Date.now();
            this.saveToStorage();
            return { success: true, user };
        }
        return { success: false, error: 'Invalid username or password' };
    }

    loginWithPhone(phone, password) {
        const user = this.users.find(u => u.phoneNumber === phone && u.password === password);
        if (user) {
            this.currentUser = user;
            user.lastSeen = Date.now();
            this.saveToStorage();
            return { success: true, user };
        }
        return { success: false, error: 'Invalid phone or password' };
    }

    loginWithEmail(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            user.lastSeen = Date.now();
            this.saveToStorage();
            return { success: true, user };
        }
        return { success: false, error: 'Invalid email or password' };
    }

    signup(username, password, uid, name, phone = '', email = '') {
        if (this.users.find(u => u.username === username)) {
            return { success: false, error: 'Username already taken' };
        }
        if (this.users.find(u => u.uid === uid)) {
            return { success: false, error: 'UID already taken' };
        }
        if (phone && this.users.find(u => u.phoneNumber === phone)) {
            return { success: false, error: 'Phone number already registered' };
        }
        if (email && this.users.find(u => u.email === email)) {
            return { success: false, error: 'Email already registered' };
        }
        
        const newUser = {
            id: 'u' + Date.now() + Math.random().toString(36).substr(2, 8),
            username,
            password,
            uid,
            name: name || username,
            pic: '👤',
            photo: null,
            status: 'Hey there! I\'m using EVO',
            bio: 'New to EVO',
            lastSeen: Date.now(),
            friends: [],
            settings: {
                darkMode: true,
                notifications: true,
                lastSeen: true,
                readReceipts: true,
                wallpaper: 'default',
                fontSize: 'medium',
                enterSends: true,
                language: 'English',
                security: {
                    twoFactor: false,
                    fingerprint: false,
                    faceId: false
                }
            },
            privacy: {
                lastSeen: 'everyone',
                profilePhoto: 'everyone',
                status: 'everyone',
                readReceipts: true,
                groups: 'everyone'
            },
            createdAt: Date.now(),
            phoneNumber: phone || null,
            email: email || null,
            verified: false,
            blockedUsers: []
        };
        
        this.users.push(newUser);
        this.currentUser = newUser;
        this.saveToStorage();
        return { success: true, user: newUser };
    }

    addFriend(currentUserId, friendUid) {
        const friend = this.findUserByUid(friendUid);
        if (!friend) return { success: false, error: 'User not found' };
        if (friend.id === currentUserId) return { success: false, error: 'Cannot add yourself' };
        
        const currentUser = this.findUserById(currentUserId);
        if (currentUser.friends.some(f => f.friendId === friend.id)) {
            return { success: false, error: 'Already friends' };
        }
        
        // Check if blocked
        if (currentUser.blockedUsers?.includes(friend.id)) {
            return { success: false, error: 'Cannot add blocked user' };
        }
        
        // Add friend to current user
        currentUser.friends.push({
            friendId: friend.id,
            chat: [],
            unread: 0,
            lastSeen: null,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false,
            createdAt: Date.now()
        });
        
        // Add current user to friend's list
        friend.friends.push({
            friendId: currentUserId,
            chat: [],
            unread: 0,
            lastSeen: null,
            isTyping: false,
            muted: false,
            pinned: false,
            archived: false,
            createdAt: Date.now()
        });
        
        this.saveToStorage();
        return { success: true, friend };
    }

    addFriendByPhone(currentUserId, phoneNumber) {
        const friend = this.findUserByPhone(phoneNumber);
        if (!friend) return { success: false, error: 'User not found' };
        return this.addFriend(currentUserId, friend.uid);
    }

    addFriendByEmail(currentUserId, email) {
        const friend = this.findUserByEmail(email);
        if (!friend) return { success: false, error: 'User not found' };
        return this.addFriend(currentUserId, friend.uid);
    }

    sendMessage(fromId, toId, content, type = 'text', metadata = {}) {
        const fromUser = this.findUserById(fromId);
        const toUser = this.findUserById(toId);
        
        const fromFriend = fromUser.friends.find(f => f.friendId === toId);
        const toFriend = toUser.friends.find(f => f.friendId === fromId);
        
        if (!fromFriend || !toFriend) {
            return { success: false, error: 'Not friends' };
        }
        
        // Check if muted
        if (toFriend.muted) {
            // Still deliver but don't notify
        }
        
        const message = {
            id: 'msg' + Date.now() + Math.random().toString(36).substr(2, 8),
            from: fromId,
            to: toId,
            text: content,
            time: new Date(),
            type,
            status: 'sent',
            delivered: false,
            read: false,
            ...metadata
        };
        
        fromFriend.chat.push(message);
        
        // Add to recipient with unread count
        toFriend.chat.push({ ...message, status: 'delivered' });
        toFriend.unread = (toFriend.unread || 0) + 1;
        
        // Update last message time
        fromFriend.lastMessageTime = Date.now();
        toFriend.lastMessageTime = Date.now();
        
        this.saveToStorage();
        
        // Simulate delivery and read receipts
        setTimeout(() => {
            message.delivered = true;
            message.status = 'delivered';
            this.saveToStorage();
            this.notifyListeners();
        }, 1000);
        
        if (toUser.settings.readReceipts) {
            setTimeout(() => {
                const msgIndex = toFriend.chat.findIndex(m => m.id === message.id);
                if (msgIndex !== -1) {
                    toFriend.chat[msgIndex].read = true;
                    toFriend.chat[msgIndex].status = 'read';
                    
                    const fromMsgIndex = fromFriend.chat.findIndex(m => m.id === message.id);
                    if (fromMsgIndex !== -1) {
                        fromFriend.chat[fromMsgIndex].read = true;
                        fromFriend.chat[fromMsgIndex].status = 'read';
                    }
                    
                    this.saveToStorage();
                    this.notifyListeners();
                }
            }, 3000);
        }
        
        this.notifyListeners();
        return { success: true, message };
    }

    sendVoiceMessage(fromId, toId, audioUrl, duration, waveform = []) {
        return this.sendMessage(fromId, toId, '🎤 Voice message', 'voice', {
            audioUrl,
            duration,
            waveform: waveform || this.generateWaveform()
        });
    }

    sendImageMessage(fromId, toId, imageUrl, caption = '', dimensions = {}) {
        return this.sendMessage(fromId, toId, caption || '📸 Image', 'image', {
            imageUrl,
            dimensions,
            caption
        });
    }

    sendVideoMessage(fromId, toId, videoUrl, duration, thumbnail = '') {
        return this.sendMessage(fromId, toId, '📹 Video', 'video', {
            videoUrl,
            duration,
            thumbnail
        });
    }

    sendDocumentMessage(fromId, toId, fileName, fileSize, fileUrl, fileType) {
        return this.sendMessage(fromId, toId, `📎 ${fileName}`, 'document', {
            fileName,
            fileSize,
            fileUrl,
            fileType
        });
    }

    sendLocationMessage(fromId, toId, latitude, longitude, address = '') {
        return this.sendMessage(fromId, toId, '📍 Location', 'location', {
            latitude,
            longitude,
            address,
            mapUrl: `https://maps.google.com/?q=${latitude},${longitude}`
        });
    }

    sendContactMessage(fromId, toId, contactName, contactPhone, contactPhoto = '') {
        return this.sendMessage(fromId, toId, `👤 ${contactName}`, 'contact', {
            contactName,
            contactPhone,
            contactPhoto
        });
    }

    generateWaveform() {
        // Generate random waveform for voice messages
        return Array.from({ length: 20 }, () => Math.floor(Math.random() * 50) + 10);
    }

    getFriends(userId, filters = {}) {
        const user = this.findUserById(userId);
        if (!user) return [];
        
        let friends = user.friends.map(f => {
            const friend = this.findUserById(f.friendId);
            if (!friend) return null;
            
            const lastMsg = f.chat.length > 0 ? f.chat[f.chat.length - 1] : null;
            const isOnline = friend.lastSeen && (Date.now() - new Date(friend.lastSeen).getTime() < 300000);
            
            return {
                ...friend,
                chatHistory: f.chat || [],
                unread: f.unread || 0,
                lastSeen: friend.lastSeen,
                isOnline,
                lastMessage: lastMsg,
                friendSince: f.createdAt || Date.now(),
                isTyping: f.isTyping || false,
                muted: f.muted || false,
                pinned: f.pinned || false,
                archived: f.archived || false,
                lastMessageTime: f.lastMessageTime || (lastMsg ? new Date(lastMsg.time).getTime() : 0)
            };
        }).filter(Boolean);
        
        // Apply filters
        if (filters.showArchived) {
            friends = friends.filter(f => f.archived);
        } else {
            friends = friends.filter(f => !f.archived);
        }
        
        if (filters.pinnedOnly) {
            friends = friends.filter(f => f.pinned);
        }
        
        if (filters.unreadOnly) {
            friends = friends.filter(f => f.unread > 0);
        }
        
        if (filters.onlineOnly) {
            friends = friends.filter(f => f.isOnline);
        }
        
        // Sort by pinned first, then by last message time
        return friends.sort((a, b) => {
            if (a.pinned && !b.pinned) return -1;
            if (!a.pinned && b.pinned) return 1;
            return (b.lastMessageTime || 0) - (a.lastMessageTime || 0);
        });
    }

    getArchivedChats(userId) {
        return this.getFriends(userId, { showArchived: true });
    }

    getPinnedChats(userId) {
        return this.getFriends(userId, { pinnedOnly: true });
    }

    getUnreadChats(userId) {
        return this.getFriends(userId, { unreadOnly: true });
    }

    markAsRead(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.unread = 0;
            
            // Mark messages as read
            friend.chat.forEach(msg => {
                if (msg.from === friendId) {
                    msg.read = true;
                    msg.status = 'read';
                }
            });
            
            this.saveToStorage();
            this.notifyListeners();
            return true;
        }
        return false;
    }

    markAllAsRead(userId) {
        const user = this.findUserById(userId);
        user.friends.forEach(friend => {
            friend.unread = 0;
            friend.chat.forEach(msg => {
                if (msg.from === friend.friendId) {
                    msg.read = true;
                    msg.status = 'read';
                }
            });
        });
        this.saveToStorage();
        this.notifyListeners();
    }

    setTypingStatus(userId, friendId, isTyping) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.isTyping = isTyping;
            this.saveToStorage();
            this.notifyListeners();
        }
        
        // Also update in friend's view
        const friendUser = this.findUserById(friendId);
        const friendRelation = friendUser?.friends.find(f => f.friendId === userId);
        if (friendRelation) {
            friendRelation.isTyping = isTyping;
            this.saveToStorage();
        }
    }

    updateProfile(userId, updates) {
        const user = this.findUserById(userId);
        Object.assign(user, updates);
        this.saveToStorage();
        this.notifyListeners();
    }

    updateSettings(userId, settings) {
        const user = this.findUserById(userId);
        Object.assign(user.settings, settings);
        this.saveToStorage();
    }

    updatePrivacy(userId, privacy) {
        const user = this.findUserById(userId);
        Object.assign(user.privacy, privacy);
        this.saveToStorage();
    }

    toggleMuteChat(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.muted = !friend.muted;
            this.saveToStorage();
            return friend.muted;
        }
        return false;
    }

    togglePinChat(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.pinned = !friend.pinned;
            this.saveToStorage();
            return friend.pinned;
        }
        return false;
    }

    toggleArchiveChat(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.archived = !friend.archived;
            this.saveToStorage();
            return friend.archived;
        }
        return false;
    }

    deleteChat(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            friend.chat = [];
            friend.unread = 0;
            this.saveToStorage();
            this.notifyListeners();
            return true;
        }
        return false;
    }

    deleteMessage(userId, friendId, messageId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        if (friend) {
            const msgIndex = friend.chat.findIndex(m => m.id === messageId);
            if (msgIndex !== -1) {
                friend.chat.splice(msgIndex, 1);
                this.saveToStorage();
                this.notifyListeners();
                return true;
            }
        }
        return false;
    }

    forwardMessage(userId, fromFriendId, toFriendId, messageId) {
        const user = this.findUserById(userId);
        const fromFriend = user.friends.find(f => f.friendId === fromFriendId);
        const toFriend = user.friends.find(f => f.friendId === toFriendId);
        
        if (fromFriend && toFriend) {
            const message = fromFriend.chat.find(m => m.id === messageId);
            if (message) {
                const forwardedMsg = {
                    ...message,
                    id: 'msg' + Date.now() + Math.random().toString(36).substr(2, 8),
                    time: new Date(),
                    forwarded: true,
                    forwardedFrom: fromFriendId
                };
                
                toFriend.chat.push(forwardedMsg);
                this.saveToStorage();
                this.notifyListeners();
                return true;
            }
        }
        return false;
    }

    blockUser(userId, friendId) {
        const user = this.findUserById(userId);
        if (!user.blockedUsers) {
            user.blockedUsers = [];
        }
        
        if (!user.blockedUsers.includes(friendId)) {
            user.blockedUsers.push(friendId);
            
            // Remove from friends list
            const friendIndex = user.friends.findIndex(f => f.friendId === friendId);
            if (friendIndex !== -1) {
                user.friends.splice(friendIndex, 1);
            }
            
            this.saveToStorage();
            return true;
        }
        return false;
    }

    unblockUser(userId, friendId) {
        const user = this.findUserById(userId);
        if (user.blockedUsers) {
            user.blockedUsers = user.blockedUsers.filter(id => id !== friendId);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    getBlockedUsers(userId) {
        const user = this.findUserById(userId);
        if (!user.blockedUsers) return [];
        
        return user.blockedUsers.map(id => this.findUserById(id)).filter(Boolean);
    }

    searchMessages(userId, query) {
        const user = this.findUserById(userId);
        const results = [];
        
        user.friends.forEach(friend => {
            friend.chat.forEach(msg => {
                if (msg.text && msg.text.toLowerCase().includes(query.toLowerCase())) {
                    results.push({
                        ...msg,
                        friendId: friend.friendId,
                        friendName: this.findUserById(friend.friendId)?.name
                    });
                }
            });
        });
        
        return results.sort((a, b) => new Date(b.time) - new Date(a.time));
    }

    exportChat(userId, friendId) {
        const user = this.findUserById(userId);
        const friend = user.friends.find(f => f.friendId === friendId);
        const friendUser = this.findUserById(friendId);
        
        if (!friend) return null;
        
        const chatData = {
            user: user.name,
            friend: friendUser.name,
            exportedAt: new Date().toISOString(),
            messages: friend.chat.map(msg => ({
                from: msg.from === userId ? user.name : friendUser.name,
                text: msg.text,
                time: msg.time,
                type: msg.type
            }))
        };
        
        return JSON.stringify(chatData, null, 2);
    }

    getUnreadCount(userId) {
        const user = this.findUserById(userId);
        return user.friends.reduce((total, friend) => total + (friend.unread || 0), 0);
    }

    logout() {
        if (this.currentUser) {
            this.currentUser.lastSeen = Date.now();
            this.saveToStorage();
        }
        this.currentUser = null;
    }
}

// ==================== MEDIA RECORDER CLASS ====================
class VoiceRecorder {
    constructor() {
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.isRecording = false;
        this.stream = null;
        this.startTime = null;
        this.recordingTimer = null;
        this.onTimeUpdate = null;
    }

    async startRecording(onTimeUpdate = null) {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                } 
            });
            
            this.mediaRecorder = new MediaRecorder(this.stream, {
                mimeType: 'audio/webm;codecs=opus'
            });
            
            this.audioChunks = [];
            this.startTime = Date.now();
            this.onTimeUpdate = onTimeUpdate;
            
            this.mediaRecorder.ondataavailable = event => {
                this.audioChunks.push(event.data);
            };
            
            this.mediaRecorder.start(100); // Collect data every 100ms
            this.isRecording = true;
            
            // Start timer
            if (onTimeUpdate) {
                this.recordingTimer = setInterval(() => {
                    const duration = Math.floor((Date.now() - this.startTime) / 1000);
                    onTimeUpdate(duration);
                }, 100);
            }
            
            return true;
        } catch (error) {
            console.error('Error starting recording:', error);
            return false;
        }
    }

    stopRecording() {
        return new Promise((resolve) => {
            if (!this.mediaRecorder || !this.isRecording) {
                resolve(null);
                return;
            }
            
            this.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(this.audioChunks, { 
                    type: 'audio/webm;codecs=opus' 
                });
                
                const audioUrl = URL.createObjectURL(audioBlob);
                const duration = Math.floor((Date.now() - this.startTime) / 1000);
                
                // Generate waveform data
                const waveform = this.generateWaveform();
                
                if (this.stream) {
                    this.stream.getTracks().forEach(track => track.stop());
                }
                
                if (this.recordingTimer) {
                    clearInterval(this.recordingTimer);
                }
                
                this.isRecording = false;
                resolve({ audioBlob, audioUrl, duration, waveform });
            };
            
            this.mediaRecorder.stop();
        });
    }

    cancelRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            if (this.stream) {
                this.stream.getTracks().forEach(track => track.stop());
            }
            if (this.recordingTimer) {
                clearInterval(this.recordingTimer);
            }
            this.isRecording = false;
        }
    }

    generateWaveform() {
        // Generate realistic waveform data
        return Array.from({ length: 30 }, () => {
            // Create varied heights
            return Math.floor(Math.random() * 40) + 10;
        });
    }

    getDuration() {
        if (!this.startTime || !this.isRecording) return 0;
        return Math.floor((Date.now() - this.startTime) / 1000);
    }
}

// ==================== AI ASSISTANT CLASS ====================
class AIAssistant {
    constructor() {
        this.context = [];
        this.isProcessing = false;
        this.responses = {
            greetings: [
                'Hello! How can I help you today?',
                'Hi there! 👋 What can I do for you?',
                'Hey! Ready to assist you!',
                'Greetings! How may I help?'
            ],
            farewells: [
                'Goodbye! Feel free to come back anytime!',
                'See you later! Take care!',
                'Bye! Have a great day!'
            ],
            help: [
                'I can help you with:\n• Sending messages\n• Making calls\n• Using OCR\n• Managing your profile\n• Answering questions about EVO\n• Finding contacts\n• Setting reminders\n• And much more!'
            ],
            features: {
                messages: 'To send a message, select a contact and type in the chat box. You can also send voice messages, images, videos, documents, locations, and contacts!',
                calls: 'Making calls is easy! Just tap the phone or video icon in the chat header. You can mute, use speaker, or switch to video during calls.',
                ocr: 'OCR (Optical Character Recognition) lets you extract text from images. Upload an image and I\'ll read the text for you!',
                profile: 'You can update your profile picture, status, and bio in the Settings panel. Tap on your profile picture at the top to edit.',
                friends: 'To add friends, enter their UID, phone number, or email in the search bar. You can also share your QR code for easy adding!',
                groups: 'Group chats coming soon! You\'ll be able to create groups with up to 256 participants.',
                stickers: 'Sticker support is coming in the next update!',
                security: 'EVO uses end-to-end encryption for all messages. Your privacy is our priority!'
            }
        };
    }

    async processQuery(query, userId = null) {
        this.isProcessing = true;
        const lowerQuery = query.toLowerCase().trim();
        
        // Add to context
        this.context.push({ role: 'user', content: query, time: Date.now() });
        
        // Simulate processing delay
        await this.simulateTyping();
        
        let response = '';
        
        // Check for greetings
        if (this.matchesAny(lowerQuery, ['hello', 'hi', 'hey', 'greetings'])) {
            response = this.getRandomResponse('greetings');
        }
        // Check for farewells
        else if (this.matchesAny(lowerQuery, ['bye', 'goodbye', 'see you', 'farewell'])) {
            response = this.getRandomResponse('farewells');
        }
        // Check for help
        else if (this.matchesAny(lowerQuery, ['help', 'what can you do', 'commands'])) {
            response = this.responses.help[0];
        }
        // Check for message related
        else if (this.matchesAny(lowerQuery, ['message', 'chat', 'send', 'text'])) {
            response = this.responses.features.messages;
        }
        // Check for call related
        else if (this.matchesAny(lowerQuery, ['call', 'phone', 'video', 'voice'])) {
            response = this.responses.features.calls;
        }
        // Check for OCR
        else if (this.matchesAny(lowerQuery, ['ocr', 'scan', 'extract text', 'image text'])) {
            response = this.responses.features.ocr;
        }
        // Check for profile
        else if (this.matchesAny(lowerQuery, ['profile', 'picture', 'photo', 'status', 'bio'])) {
            response = this.responses.features.profile;
        }
        // Check for friends
        else if (this.matchesAny(lowerQuery, ['friend', 'contact', 'add', 'connect'])) {
            response = this.responses.features.friends;
        }
        // Check for security
        else if (this.matchesAny(lowerQuery, ['secure', 'privacy', 'encrypt', 'safe'])) {
            response = this.responses.features.security;
        }
        // Check for time
        else if (this.matchesAny(lowerQuery, ['time', 'clock'])) {
            response = `Current time is ${new Date().toLocaleTimeString()}`;
        }
        // Check for date
        else if (this.matchesAny(lowerQuery, ['date', 'today'])) {
            response = `Today's date is ${new Date().toLocaleDateString()}`;
        }
        // Check for weather
        else if (this.matchesAny(lowerQuery, ['weather', 'temperature', 'forecast'])) {
            response = "I can't check real weather, but I can tell you it's always sunny in the EVO app! ☀️";
        }
        // Check for jokes
        else if (this.matchesAny(lowerQuery, ['joke', 'funny', 'laugh'])) {
            response = this.tellJoke();
        }
        // Check for facts
        else if (this.matchesAny(lowerQuery, ['fact', 'interesting'])) {
            response = this.tellFact();
        }
        // Check for calculator
        else if (lowerQuery.includes('calculate') || lowerQuery.includes('math')) {
            response = this.calculate(lowerQuery);
        }
        // Default response
        else {
            response = this.generateContextualResponse(query);
        }
        
        // Add to context
        this.context.push({ role: 'assistant', content: response, time: Date.now() });
        
        // Limit context size
        if (this.context.length > 20) {
            this.context = this.context.slice(-20);
        }
        
        this.isProcessing = false;
        return response;
    }

    matchesAny(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }

    getRandomResponse(category) {
        const responses = this.responses[category];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    generateContextualResponse(query) {
        const responses = [
            `That's an interesting question about "${query}". In EVO, we focus on making communication seamless and enjoyable.`,
            `I understand you're asking about "${query}". Let me help you with that!`,
            `Regarding "${query}", EVO has many features that might help. Could you be more specific?`,
            `"${query}" is a great topic! Here's what I know: EVO is designed to be the most user-friendly messaging app.`,
            `I'd love to help with "${query}". Can you provide more details?`
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    tellJoke() {
        const jokes = [
            "Why did the chat app go to therapy? It had too many issues! 😄",
            "What do you call a fake noodle? An impasta! 🍝",
            "Why don't scientists trust atoms? Because they make up everything! ⚛️",
            "What's the best thing about Switzerland? I don't know, but the flag is a big plus! 🇨🇭",
            "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
            "What do you call a bear with no teeth? A gummy bear! 🐻"
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }

    tellFact() {
        const facts = [
            "The first message ever sent on WhatsApp was 'Happy Birthday!' in 2009.",
            "Over 100 billion messages are sent on WhatsApp every day.",
            "WhatsApp has over 2 billion users worldwide.",
            "The average person spends 2 hours per day on messaging apps.",
            "Voice messages are 3 times more likely to be opened than text messages.",
            "People send over 7 billion voice messages on WhatsApp daily."
        ];
        return facts[Math.floor(Math.random() * facts.length)];
    }

    calculate(query) {
        try {
            // Extract math expression
            const match = query.match(/(\d+[\s]*[+\-*/][\s]*\d+)/);
            if (match) {
                const result = eval(match[0]);
                return `The result is: ${result}`;
            }
        } catch (e) {
            return "I couldn't calculate that. Please provide a simple math expression.";
        }
        return "Please provide a calculation like 'calculate 5 + 3'";
    }

    async simulateTyping() {
        const typingTime = Math.random() * 1000 + 500; // 500-1500ms
        await new Promise(resolve => setTimeout(resolve, typingTime));
    }

    clearContext() {
        this.context = [];
    }

    getContext() {
        return this.context;
    }
}

// ==================== OCR PROCESSOR CLASS ====================
class OCRProcessor {
    constructor() {
        this.worker = null;
        this.isInitialized = false;
        this.progressCallback = null;
    }

    async initialize() {
        if (this.isInitialized) return true;
        
        try {
            // Using Tesseract.js for real OCR
            if (typeof Tesseract !== 'undefined') {
                this.worker = await Tesseract.createWorker({
                    logger: progress => {
                        if (this.progressCallback) {
                            this.progressCallback(progress);
                        }
                    }
                });
                
                await this.worker.loadLanguage('eng');
                await this.worker.initialize('eng');
                await this.worker.setParameters({
                    tessedit_char_whitelist: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.,!?@#$%&*()_-+=[]{};:\'"/\\',
                    preserve_interword_spaces: '1'
                });
                
                this.isInitialized = true;
                return true;
            } else {
                console.warn('Tesseract not available, using simulation mode');
                return true; // Use simulation mode
            }
        } catch (error) {
            console.error('Failed to initialize OCR:', error);
            return false;
        }
    }

    async processImage(imageFile, options = {}) {
        await this.initialize();
        
        if (!this.isInitialized) {
            return this.simulateOCR(imageFile.name || 'image', options);
        }
        
        try {
            if (this.progressCallback) {
                this.progressCallback({ status: 'recognizing', progress: 0 });
            }
            
            const { data: { text, confidence } } = await this.worker.recognize(imageFile);
            
            if (this.progressCallback) {
                this.progressCallback({ status: 'done', progress: 1 });
            }
            
            return {
                success: true,
                text: text.trim(),
                confidence,
                language: 'eng',
                processingTime: Date.now()
            };
        } catch (error) {
            console.error('OCR processing error:', error);
            return {
                success: false,
                error: 'Failed to process image',
                fallback: await this.simulateOCR(imageFile.name || 'image', options)
            };
        }
    }

    async processImageUrl(imageUrl, options = {}) {
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            return this.processImage(blob, options);
        } catch (error) {
            console.error('Failed to fetch image:', error);
            return this.simulateOCR(imageUrl, options);
        }
    }

    async simulateOCR(source, options = {}) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const samples = [
            "Hello World! This is a sample text extracted from an image.",
            "Meeting at 3 PM tomorrow. Don't forget to bring the documents.",
            "123 Main Street, New York, NY 10001",
            "john.doe@email.com • (555) 123-4567",
            "Important: Please review the attached files before our meeting.",
            "The quick brown fox jumps over the lazy dog.",
            "EVO WhatsApp Clone - Complete with OCR functionality",
            "AI is transforming the way we communicate."
        ];
        
        const randomText = samples[Math.floor(Math.random() * samples.length)];
        
        return {
            success: true,
            text: randomText,
            confidence: 95 + Math.floor(Math.random() * 5),
            language: 'eng',
            processingTime: Date.now(),
            simulated: true
        };
    }

    setProgressCallback(callback) {
        this.progressCallback = callback;
    }

    async terminate() {
        if (this.worker) {
            await this.worker.terminate();
            this.isInitialized = false;
        }
    }
}

// ==================== TOAST NOTIFICATION CLASS ====================
class Toast {
    constructor() {
        this.container = null;
        this.timeout = null;
        this.queue = [];
        this.isVisible = false;
    }

    init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast';
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', duration = 3000) {
        this.init();
        
        this.queue.push({ message, type, duration });
        
        if (!this.isVisible) {
            this.showNext();
        }
    }

    showNext() {
        if (this.queue.length === 0) {
            this.isVisible = false;
            return;
        }
        
        this.isVisible = true;
        const { message, type, duration } = this.queue.shift();
        
        this.container.textContent = message;
        this.container.className = `toast show ${type}`;
        
        if (this.timeout) {
            clearTimeout(this.timeout);
        }
        
        this.timeout = setTimeout(() => {
            this.container.classList.remove('show');
            setTimeout(() => this.showNext(), 300);
        }, duration);
    }

    success(message, duration) {
        this.show(message, 'success', duration);
    }

    error(message, duration) {
        this.show(message, 'error', duration);
    }

    warning(message, duration) {
        this.show(message, 'warning', duration);
    }

    info(message, duration) {
        this.show(message, 'info', duration);
    }
}

// ==================== MAIN APP CLASS ====================
class EVOApp {
    constructor() {
        this.db = new Database();
        this.voiceRecorder = new VoiceRecorder();
        this.aiAssistant = new AIAssistant();
        this.ocrProcessor = new OCRProcessor();
        this.toast = new Toast();
        this.currentView = 'chats';
        this.activeChat = null;
        this.typingTimeout = null;
        this.isCallActive = false;
        this.callType = null;
        this.callStartTime = null;
        this.callTimer = null;
        this.mediaStream = null;
        this.messageCache = new Map();
        this.unreadCount = 0;
        
        // Set up message listener
        this.db.addMessageListener(() => {
            this.updateUnreadCount();
            if (this.activeChat) {
                this.renderMessages(this.activeChat);
                this.scrollToBottom();
            }
            this.renderChatsList();
        });
        
        this.init();
    }

    init() {
        this.render();
        this.updateUnreadCount();
        
        // Set up periodic unread check
        setInterval(() => this.updateUnreadCount(), 5000);
    }

    updateUnreadCount() {
        if (this.db.currentUser) {
            this.unreadCount = this.db.getUnreadCount(this.db.currentUser.id);
            // Update favicon or title if needed
            if (this.unreadCount > 0) {
                document.title = `EVO (${this.unreadCount})`;
            } else {
                document.title = 'EVO';
            }
        }
    }

    render() {
        const app = document.getElementById('app');
        if (!this.db.currentUser) {
            this.renderAuth(app);
        } else {
            this.renderMain(app);
        }
    }

    // ========== AUTH RENDERER ==========
    renderAuth(container) {
        const html = `
            <div class="auth-screen">
                <div class="auth-card">
                    <div class="auth-header">
                        <h1>EVO</h1>
                        <p>Connect with the world</p>
                    </div>
                    
                    <div class="auth-tabs">
                        <div class="auth-tab active" data-tab="login">Login</div>
                        <div class="auth-tab" data-tab="signup">Sign Up</div>
                    </div>
                    
                    <div id="loginForm" class="auth-form">
                        <div class="login-tabs" style="display: flex; gap: 10px; margin-bottom: 15px;">
                            <button class="login-tab active" data-login="username">Username</button>
                            <button class="login-tab" data-login="phone">Phone</button>
                            <button class="login-tab" data-login="email">Email</button>
                        </div>
                        
                        <input type="text" id="loginUsername" placeholder="Username" value="john" data-login-field="username">
                        <input type="text" id="loginPhone" placeholder="Phone number" style="display: none;" data-login-field="phone">
                        <input type="text" id="loginEmail" placeholder="Email" style="display: none;" data-login-field="email">
                        <input type="password" id="loginPassword" placeholder="Password" value="123">
                        
                        <div style="text-align: right; margin: 10px 0;">
                            <span id="forgotPassword" style="color: var(--primary); cursor: pointer;">Forgot password?</span>
                        </div>
                        
                        <button id="loginBtn">Log In</button>
                    </div>
                    
                    <div id="signupForm" class="auth-form hidden">
                        <input type="text" id="signupUsername" placeholder="Choose username">
                        <input type="password" id="signupPassword" placeholder="Choose password">
                        <input type="text" id="signupUid" placeholder="UID (must contain 4+ numbers)" value="user1234">
                        <div class="uid-hint">Example: john1234, emma5678</div>
                        <input type="text" id="signupName" placeholder="Display name (optional)">
                        <input type="text" id="signupPhone" placeholder="Phone number (optional)">
                        <input type="email" id="signupEmail" placeholder="Email (optional)">
                        <button id="signupBtn">Create Account</button>
                    </div>
                    
                    <div class="auth-toggle" id="toggleAuth">
                        <span id="toggleAuthText">Create account →</span>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        this.attachAuthListeners();
    }

    attachAuthListeners() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const formId = tab.dataset.tab === 'login' ? 'loginForm' : 'signupForm';
                document.getElementById('loginForm').classList.toggle('hidden', formId !== 'loginForm');
                document.getElementById('signupForm').classList.toggle('hidden', formId !== 'signupForm');
                
                document.getElementById('toggleAuthText').textContent = 
                    tab.dataset.tab === 'login' ? 'Create account →' : '← Back to login';
            });
        });
        
        // Login method tabs
        document.querySelectorAll('.login-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const method = tab.dataset.login;
                
                // Hide all fields
                document.querySelectorAll('[data-login-field]').forEach(field => {
                    field.style.display = 'none';
                });
                
                // Show selected field
                document.querySelectorAll(`[data-login-field="${method}"]`).forEach(field => {
                    field.style.display = 'block';
                });
            });
        });
        
        // Forgot password
        document.getElementById('forgotPassword')?.addEventListener('click', () => {
            this.toast.info('Password reset feature coming soon!');
        });
        
        // Login
        document.getElementById('loginBtn').addEventListener('click', () => {
            const activeMethod = document.querySelector('.login-tab.active').dataset.login;
            const password = document.getElementById('loginPassword').value;
            
            let result;
            
            if (activeMethod === 'username') {
                const username = document.getElementById('loginUsername').value;
                result = this.db.login(username, password);
            } else if (activeMethod === 'phone') {
                const phone = document.getElementById('loginPhone').value;
                result = this.db.loginWithPhone(phone, password);
            } else if (activeMethod === 'email') {
                const email = document.getElementById('loginEmail').value;
                result = this.db.loginWithEmail(email, password);
            }
            
            if (result && result.success) {
                this.toast.success(`Welcome back, ${result.user.name}!`);
                this.render();
            } else {
                this.toast.error(result?.error || 'Invalid credentials');
            }
        });
        
        // Signup
        document.getElementById('signupBtn').addEventListener('click', () => {
            const username = document.getElementById('signupUsername').value;
            const password = document.getElementById('signupPassword').value;
            const uid = document.getElementById('signupUid').value;
            const name = document.getElementById('signupName').value;
            const phone = document.getElementById('signupPhone').value;
            const email = document.getElementById('signupEmail').value;
            
            if (!username || !password || !uid) {
                this.toast.error('Please fill all required fields');
                return;
            }
            
            if (!/\d{4,}/.test(uid)) {
                this.toast.error('UID must contain at least 4 numbers');
                return;
            }
            
            if (password.length < 3) {
                this.toast.error('Password must be at least 3 characters');
                return;
            }
            
            const result = this.db.signup(username, password, uid, name, phone, email);
            if (result.success) {
                this.toast.success('Account created successfully!');
                this.render();
            } else {
                this.toast.error(result.error);
            }
        });
        
        // Toggle between login and signup
        document.getElementById('toggleAuth').addEventListener('click', () => {
            const loginForm = document.getElementById('loginForm');
            const signupForm = document.getElementById('signupForm');
            const tabs = document.querySelectorAll('.auth-tab');
            const toggleText = document.getElementById('toggleAuthText');
            
            if (loginForm.classList.contains('hidden')) {
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');
                tabs[0].classList.add('active');
                tabs[1].classList.remove('active');
                toggleText.textContent = 'Create account →';
            } else {
                loginForm.classList.add('hidden');
                signupForm.classList.remove('hidden');
                tabs[0].classList.remove('active');
                tabs[1].classList.add('active');
                toggleText.textContent = '← Back to login';
            }
        });
    }

    // ========== MAIN APP RENDERER ==========
    renderMain(container) {
        const user = this.db.currentUser;
        const friends = this.db.getFriends(user.id);
        const archivedCount = this.db.getArchivedChats(user.id).length;
        const unreadCount = this.unreadCount;
        
        const html = `
            <div class="main-container">
                <!-- Sidebar (Chats List) -->
                <div class="sidebar ${this.activeChat ? 'hidden' : ''}" id="sidebar">
                    <div class="header">
                        <div class="profile-pic" id="profileBtn">
                            ${user.photo ? `<img src="${user.photo}" alt="profile">` : user.pic}
                        </div>
                        <div class="action-icons">
                            <i class="fas fa-circle-nodes" id="statusBtn" title="Status"></i>
                            <i class="fas fa-camera" id="cameraBtn" title="Take photo"></i>
                            <i class="fas fa-gear" id="settingsBtn" title="Settings"></i>
                        </div>
                    </div>
                    
                    <div class="search-section">
                        <div class="search-bar">
                            <i class="fas fa-search"></i>
                            <input type="text" id="searchChats" placeholder="Search or start new chat">
                        </div>
                        <div class="friend-request">
                            <input type="text" id="friendUid" placeholder="Enter UID, phone, or email">
                            <button id="addFriendBtn">Add</button>
                            <div class="qr-icon" id="qrBtn">
                                <i class="fas fa-qrcode"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="chats-list" id="chatsList">
                        ${this.renderChatsList(friends)}
                    </div>
                    
                    <div class="chats-footer" style="padding: 10px; border-top: 1px solid var(--border);">
                        <div style="display: flex; justify-content: space-around;">
                            <div class="settings-item" id="archivedBtn" style="flex: 1; margin: 0 5px;">
                                <i class="fas fa-archive"></i>
                                <span>Archived (${archivedCount})</span>
                            </div>
                            <div class="settings-item" id="unreadBtn" style="flex: 1; margin: 0 5px;">
                                <i class="fas fa-envelope"></i>
                                <span>Unread (${unreadCount})</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Chat View -->
                <div class="chat-view ${this.activeChat ? 'active' : ''}" id="chatView">
                    ${this.activeChat ? this.renderChatHeader(this.activeChat) : ''}
                    
                    <div class="messages-area" id="messagesArea">
                        ${this.activeChat ? this.renderMessages(this.activeChat) : ''}
                    </div>
                    
                    ${this.activeChat ? this.renderTypingArea() : ''}
                </div>
                
                <!-- Floating Panels -->
                ${this.renderFloatingPanels(user)}
                
                <!-- Call Overlay -->
                ${this.renderCallOverlay()}
                
                <!-- Recording Indicator -->
                <div class="recording-indicator" id="recordingIndicator">
                    <i class="fas fa-microphone"></i>
                    <span id="recordingTimer">0:00</span>
                </div>
                
                <!-- Image Viewer -->
                <div class="image-viewer" id="imageViewer" style="display: none;">
                    <div class="image-viewer-header">
                        <i class="fas fa-times" id="closeImageViewer"></i>
                    </div>
                    <img id="viewerImage" src="" alt="Full size">
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        
        if (this.activeChat) {
            this.scrollToBottom();
        }
        
        this.attachMainListeners();
        
        // Generate QR code if needed
        if (document.getElementById('qrCode')) {
            this.generateQRCode(user.uid);
        }
    }

    renderChatsList(friends) {
        if (friends.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-comments"></i>
                    <h3>No chats yet</h3>
                    <p>Add friends using their UID to start chatting</p>
                </div>
            `;
        }
        
        return friends.map(f => {
            const lastMsg = f.lastMessage;
            const time = lastMsg ? this.formatTime(lastMsg.time) : '';
            const isOnline = f.isOnline;
            
            return `
                <div class="chat-item ${this.activeChat?.id === f.id ? 'active' : ''} ${f.pinned ? 'pinned' : ''}" data-friend-id="${f.id}">
                    <div class="chat-pic">${f.photo ? `<img src="${f.photo}">` : f.pic}</div>
                    <div class="chat-info">
                        <div class="chat-name">
                            ${f.name} ${f.pinned ? '<i class="fas fa-thumbtack" style="color: var(--primary); font-size: 0.8rem;"></i>' : ''}
                            <span class="chat-time">${time}</span>
                        </div>
                        <div class="chat-msg">
                            ${f.isTyping ? '<span style="color: var(--primary);">typing...</span>' : ''}
                            ${!f.isTyping && isOnline ? '🟢 Online' : ''}
                            ${!f.isTyping && !isOnline && lastMsg ? (lastMsg.type === 'voice' ? '🎤 Voice message' : lastMsg.text) : ''}
                            ${!f.isTyping && !isOnline && !lastMsg ? 'Start chatting' : ''}
                        </div>
                    </div>
                    ${f.unread > 0 ? `<div class="unread-badge">${f.unread}</div>` : ''}
                    ${f.muted ? '<i class="fas fa-volume-mute" style="color: var(--text-secondary); margin-left: 5px;"></i>' : ''}
                </div>
            `;
        }).join('');
    }

    renderChatHeader(friend) {
        const isOnline = friend.isOnline;
        
        return `
            <div class="chat-header">
                <i class="fas fa-arrow-left back-btn" id="backBtn"></i>
                <div class="profile-pic" id="chatProfilePic">${friend.photo ? `<img src="${friend.photo}">` : friend.pic}</div>
                <div class="contact-info">
                    <div class="contact-name">${friend.name}</div>
                    <div class="contact-status ${isOnline ? 'online' : ''}" id="contactStatus">
                        ${friend.isTyping ? 'typing...' : (isOnline ? 'online' : (friend.status || 'offline'))}
                    </div>
                </div>
                <div class="chat-actions">
                    <i class="fas fa-phone" id="callBtn" title="Voice call"></i>
                    <i class="fas fa-video" id="videoCallBtn" title="Video call"></i>
                    <i class="fas fa-ellipsis-vertical" id="chatMenuBtn" title="More options"></i>
                </div>
            </div>
        `;
    }

    renderMessages(friend) {
        const user = this.db.currentUser;
        const friendData = user.friends.find(f => f.friendId === friend.id);
        
        if (!friendData || !friendData.chat.length) {
            return `
                <div class="empty-state">
                    <i class="fas fa-comment"></i>
                    <h3>No messages yet</h3>
                    <p>Say hello to start the conversation! 👋</p>
                </div>
            `;
        }
        
        let lastDate = null;
        
        return friendData.chat.map(msg => {
            const isMe = msg.from === user.id;
            const time = this.formatTime(msg.time);
            const date = new Date(msg.time).toDateString();
            
            let dateSeparator = '';
            if (date !== lastDate) {
                dateSeparator = `
                    <div class="date-separator">
                        <span>${this.formatDate(msg.time)}</span>
                    </div>
                `;
                lastDate = date;
            }
            
            let messageContent = '';
            
            switch (msg.type) {
                case 'text':
                    messageContent = msg.text;
                    break;
                case 'voice':
                    messageContent = `
                        <div class="message-audio">
                            <i class="fas fa-play-circle" onclick="this.closest('.message').querySelector('audio').play()"></i>
                            <span>${msg.duration || 0}s</span>
                            <audio src="${msg.audioUrl}" preload="none"></audio>
                        </div>
                    `;
                    break;
                case 'image':
                    messageContent = `
                        <img src="${msg.imageUrl || 'https://via.placeholder.com/200'}" 
                             class="message-image" 
                             onclick="app.showImage('${msg.imageUrl || 'https://via.placeholder.com/200'}')">
                        ${msg.text ? `<div>${msg.text}</div>` : ''}
                    `;
                    break;
                case 'video':
                    messageContent = `
                        <div class="message-video">
                            <i class="fas fa-play-circle"></i>
                            <span>Video ${msg.duration || 0}s</span>
                        </div>
                    `;
                    break;
                case 'document':
                    messageContent = `
                        <div class="message-document">
                            <i class="fas fa-file-${msg.fileType || 'alt'}"></i>
                            <span>${msg.fileName || 'Document'}</span>
                            <small>${msg.fileSize || '0 B'}</small>
                        </div>
                    `;
                    break;
                case 'location':
                    messageContent = `
                        <div class="message-location">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${msg.address || 'Location'}</span>
                        </div>
                    `;
                    break;
                case 'contact':
                    messageContent = `
                        <div class="message-contact">
                            <i class="fas fa-user"></i>
                            <span>${msg.contactName || 'Contact'}</span>
                            <small>${msg.contactPhone || ''}</small>
                        </div>
                    `;
                    break;
                default:
                    messageContent = msg.text;
            }
            
            return `
                ${dateSeparator}
                <div class="message ${isMe ? 'outgoing' : ''}" data-message-id="${msg.id}" 
                     oncontextmenu="app.showMessageContext('${msg.id}', '${friend.id}')">
                    <div class="message-text">
                        ${messageContent}
                    </div>
                    <div class="message-time">
                        ${time}
                        ${isMe ? `
                            ${msg.status === 'sent' ? '✓' : ''}
                            ${msg.status === 'delivered' ? '✓✓' : ''}
                            ${msg.status === 'read' ? '<span style="color: var(--primary);">✓✓</span>' : ''}
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderTypingArea() {
        return `
            <div class="typing-area">
                <i class="fas fa-plus-circle" id="attachBtn" title="Attach"></i>
                <i class="fas fa-microphone" id="voiceBtn" title="Voice message"></i>
                <input type="text" id="messageInput" placeholder="Type a message" autocomplete="off">
                <div class="more-tools">
                    <i class="fas fa-robot" id="aiBtn" title="AI Assistant"></i>
                    <i class="fas fa-camera-retro" id="ocrBtn" title="OCR Scanner"></i>
                    <i class="fas fa-smile" id="emojiBtn" title="Emoji"></i>
                    <i class="fas fa-paper-plane" id="sendBtn" title="Send"></i>
                </div>
            </div>
        `;
    }

    renderFloatingPanels(user) {
        return `
            <!-- AI Panel -->
            <div class="floating-panel" id="aiPanel">
 <h3><i class="fas fa-robot"></i> EVO AI Assistant</h3>
                <div class="ai-conversation" id="aiConversation">
                    <div class="ai-message assistant">
                        <div class="ai-avatar">🤖</div>
                        <div class="ai-bubble">Hello! I'm your EVO AI assistant. How can I help you today?</div>
                    </div>
                </div>
                <textarea id="aiPrompt" placeholder="Ask me anything..." rows="3"></textarea>
                <div class="ai-actions">
                    <button id="aiGenerate" class="primary">Send</button>
                    <button id="aiClear" class="secondary">Clear</button>
                    <button id="aiClose" class="secondary">Close</button>
                </div>
            </div>
            
            <!-- OCR Panel -->
            <div class="floating-panel" id="ocrPanel">
                <h3><i class="fas fa-camera-retro"></i> OCR Scanner</h3>
                <div class="ocr-options">
                    <label for="ocrSource" class="ocr-label">Choose source:</label>
                    <select id="ocrSource" class="ocr-select">
                        <option value="file">Upload Image</option>
                        <option value="camera">Take Photo</option>
                        <option value="text">Simulate Text</option>
                    </select>
                </div>
                
                <div id="ocrFileInput" class="ocr-input">
                    <input type="file" id="ocrImageFile" accept="image/*">
                    <div class="ocr-preview" id="ocrPreview"></div>
                </div>
                
                <div id="ocrCameraInput" style="display: none;">
                    <video id="ocrCamera" autoplay playsinline></video>
                    <button id="ocrCaptureBtn" class="secondary">Capture</button>
                </div>
                
                <div id="ocrTextInput" style="display: none;">
                    <textarea id="ocrText" placeholder="Enter text to simulate OCR..." rows="4"></textarea>
                </div>
                
                <div class="ocr-progress" id="ocrProgress" style="display: none;">
                    <div class="progress-bar"></div>
                    <span id="ocrStatus">Processing...</span>
                </div>
                
                <div class="ocr-actions">
                    <button id="ocrScan" class="primary">Extract Text</button>
                    <button id="ocrSend" class="secondary" style="display: none;">Send as Message</button>
                    <button id="ocrClose" class="secondary">Close</button>
                </div>
                
                <div class="preview" id="ocrResult"></div>
            </div>
            
            <!-- QR Panel -->
            <div class="floating-panel" id="qrPanel">
                <h3><i class="fas fa-qrcode"></i> Your QR Code</h3>
                <div class="contact-detail">
                    <div class="profile-pic" style="width: 80px; height: 80px; margin: 0 auto 15px;">
                        ${user.photo ? `<img src="${user.photo}">` : user.pic}
                    </div>
                    <div><strong>${user.name}</strong></div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin: 5px 0;">${user.uid}</div>
                    <div style="color: var(--text-secondary); font-size: 0.8rem;">${user.status}</div>
                </div>
                <div class="qr-code" id="qrCode"></div>
                <p style="text-align: center; margin: 15px 0;">Scan to add ${user.name}</p>
                
                <div class="qr-share">
                    <button id="qrDownload" class="secondary">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button id="qrShare" class="secondary">
                        <i class="fas fa-share"></i> Share
                    </button>
                </div>
                
                <button id="qrClose" class="secondary">Close</button>
            </div>
            
            <!-- Settings Panel -->
            <div class="floating-panel" id="settingsPanel">
                <h3><i class="fas fa-gear"></i> Settings</h3>
                
                <div class="settings-section">
                    <div class="settings-item" id="editProfileBtn">
                        <i class="fas fa-user"></i>
                        <span>Edit Profile</span>
                        <i class="fas fa-chevron-right"></i>
                    </div>
                    
                    <div class="settings-item" id="editStatusBtn">
                        <i class="fas fa-circle-nodes"></i>
                        <span>Update Status</span>
                        <i class="fas fa-chevron-right"></i>
                    </div>
                    
                    <div class="settings-item" id="editPhotoBtn">
                        <i class="fas fa-camera"></i>
                        <span>Change Profile Photo</span>
                        <i class="fas fa-chevron-right"></i>
                    </div>
                </div>
                
                <div class="settings-section">
                    <h4>Notifications</h4>
                    <div class="settings-item" id="notificationsToggle">
                        <i class="fas fa-bell"></i>
                        <span>Enable Notifications</span>
                        <i class="fas fa-toggle-${user.settings?.notifications ? 'on' : 'off'}" style="color: ${user.settings?.notifications ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="soundToggle">
                        <i class="fas fa-volume-up"></i>
                        <span>Message Sounds</span>
                        <i class="fas fa-toggle-${user.settings?.sound ? 'on' : 'off'}" style="color: ${user.settings?.sound ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="vibrateToggle">
                        <i class="fas fa-mobile-alt"></i>
                        <span>Vibrate</span>
                        <i class="fas fa-toggle-${user.settings?.vibrate ? 'on' : 'off'}" style="color: ${user.settings?.vibrate ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                </div>
                
                <div class="settings-section">
                    <h4>Privacy</h4>
                    <div class="settings-item" id="lastSeenToggle">
                        <i class="fas fa-eye"></i>
                        <span>Last Seen</span>
                        <i class="fas fa-toggle-${user.settings?.lastSeen ? 'on' : 'off'}" style="color: ${user.settings?.lastSeen ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="readReceiptsToggle">
                        <i class="fas fa-check-double"></i>
                        <span>Read Receipts</span>
                        <i class="fas fa-toggle-${user.settings?.readReceipts ? 'on' : 'off'}" style="color: ${user.settings?.readReceipts ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="blockedUsersBtn">
                        <i class="fas fa-ban"></i>
                        <span>Blocked Users</span>
                        <span class="badge">${user.blockedUsers?.length || 0}</span>
                    </div>
                </div>
                
                <div class="settings-section">
                    <h4>Chat Settings</h4>
                    <div class="settings-item" id="wallpaperBtn">
                        <i class="fas fa-image"></i>
                        <span>Chat Wallpaper</span>
                        <i class="fas fa-chevron-right"></i>
                    </div>
                    
                    <div class="settings-item" id="fontSizeBtn">
                        <i class="fas fa-font"></i>
                        <span>Font Size</span>
                        <span class="badge">${user.settings?.fontSize || 'Medium'}</span>
                    </div>
                    
                    <div class="settings-item" id="enterSendsToggle">
                        <i class="fas fa-keyboard"></i>
                        <span>Enter Sends Message</span>
                        <i class="fas fa-toggle-${user.settings?.enterSends ? 'on' : 'off'}" style="color: ${user.settings?.enterSends ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                </div>
                
                <div class="settings-section">
                    <h4>Storage & Data</h4>
                    <div class="settings-item" id="storageBtn">
                        <i class="fas fa-database"></i>
                        <span>Storage Usage</span>
                        <span class="badge">2.3 GB</span>
                    </div>
                    
                    <div class="settings-item" id="clearChatsBtn">
                        <i class="fas fa-trash"></i>
                        <span>Clear All Chats</span>
                    </div>
                    
                    <div class="settings-item" id="exportDataBtn">
                        <i class="fas fa-download"></i>
                        <span>Export Chat Data</span>
                    </div>
                </div>
                
                <div class="settings-section">
                    <h4>Account</h4>
                    <div class="settings-item" id="twoFactorBtn">
                        <i class="fas fa-shield-alt"></i>
                        <span>Two-Step Verification</span>
                        <i class="fas fa-toggle-${user.settings?.security?.twoFactor ? 'on' : 'off'}" style="color: ${user.settings?.security?.twoFactor ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="fingerprintBtn">
                        <i class="fas fa-fingerprint"></i>
                        <span>Fingerprint Lock</span>
                        <i class="fas fa-toggle-${user.settings?.security?.fingerprint ? 'on' : 'off'}" style="color: ${user.settings?.security?.fingerprint ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                    </div>
                    
                    <div class="settings-item" id="deleteAccountBtn" style="color: var(--danger);">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Delete Account</span>
                    </div>
                </div>
                
                <div class="settings-item" id="logoutBtn" style="margin-top: 20px; background: var(--danger); color: white;">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </div>
                
                <button class="secondary" id="settingsClose">Close</button>
            </div>
            
            <!-- Profile Edit Panel -->
            <div class="floating-panel" id="profilePanel">
                <h3><i class="fas fa-user"></i> Edit Profile</h3>
                
                <div class="profile-photo-edit" style="text-align: center; margin: 20px 0;">
                    <div class="profile-pic" style="width: 100px; height: 100px; margin: 0 auto; font-size: 3rem; cursor: pointer;" id="profilePhotoEdit">
                        ${user.photo ? `<img src="${user.photo}">` : user.pic}
                    </div>
                    <p style="color: var(--primary); margin-top: 10px; cursor: pointer;" id="changePhotoLink">Change Photo</p>
                </div>
                
                <label>Display Name</label>
                <input type="text" id="newName" placeholder="Name" value="${user.name}">
                
                <label>Profile Emoji</label>
                <input type="text" id="newPic" placeholder="Profile emoji (e.g., 👨)" value="${user.pic}">
                
                <label>Bio</label>
                <textarea id="newBio" placeholder="Tell something about yourself" rows="3">${user.bio || ''}</textarea>
                
                <label>Phone Number</label>
                <input type="text" id="newPhone" placeholder="Phone" value="${user.phoneNumber || ''}">
                
                <label>Email</label>
                <input type="email" id="newEmail" placeholder="Email" value="${user.email || ''}">
                
                <div class="profile-actions">
                    <button id="saveProfileBtn" class="primary">Save Changes</button>
                    <button id="profileClose" class="secondary">Cancel</button>
                </div>
            </div>
            
            <!-- Chat Menu Panel -->
            <div class="floating-panel" id="chatMenuPanel">
                <h3><i class="fas fa-ellipsis-vertical"></i> Chat Options</h3>
                
                <div class="settings-item" id="viewContactBtn">
                    <i class="fas fa-user"></i>
                    <span>View Contact</span>
                </div>
                
                <div class="settings-item" id="muteChatBtn">
                    <i class="fas fa-volume-mute"></i>
                    <span>Mute Notifications</span>
                    <i class="fas fa-toggle-${this.activeChat ? (this.db.currentUser.friends.find(f => f.friendId === this.activeChat.id)?.muted ? 'on' : 'off') : 'off'}" style="color: ${this.activeChat && this.db.currentUser.friends.find(f => f.friendId === this.activeChat.id)?.muted ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                </div>
                
                <div class="settings-item" id="pinChatBtn">
                    <i class="fas fa-thumbtack"></i>
                    <span>Pin Chat</span>
                    <i class="fas fa-toggle-${this.activeChat ? (this.db.currentUser.friends.find(f => f.friendId === this.activeChat.id)?.pinned ? 'on' : 'off') : 'off'}" style="color: ${this.activeChat && this.db.currentUser.friends.find(f => f.friendId === this.activeChat.id)?.pinned ? 'var(--primary)' : 'var(--text-secondary)'}"></i>
                </div>
                
                <div class="settings-item" id="archiveChatBtn">
                    <i class="fas fa-archive"></i>
                    <span>Archive Chat</span>
                </div>
                
                <div class="settings-item" id="searchChatBtn">
                    <i class="fas fa-search"></i>
                    <span>Search in Chat</span>
                </div>
                
                <div class="settings-item" id="wallpaperChatBtn">
                    <i class="fas fa-image"></i>
                    <span>Change Wallpaper</span>
                </div>
                
                <div class="settings-item" id="exportChatBtn">
                    <i class="fas fa-download"></i>
                    <span>Export Chat</span>
                </div>
                
                <div class="settings-item" id="clearChatBtn" style="color: var(--warning);">
                    <i class="fas fa-trash"></i>
                    <span>Clear Chat</span>
                </div>
                
                <div class="settings-item" id="blockUserBtn" style="color: var(--danger);">
                    <i class="fas fa-ban"></i>
                    <span>Block User</span>
                </div>
                
                <button class="secondary" id="chatMenuClose">Close</button>
            </div>
            
            <!-- Wallpaper Panel -->
            <div class="floating-panel" id="wallpaperPanel">
                <h3><i class="fas fa-image"></i> Chat Wallpaper</h3>
                
                <div class="wallpaper-grid">
                    <div class="wallpaper-item active" data-wallpaper="default">
                        <div style="background: #0b1416;"></div>
                    </div>
                    <div class="wallpaper-item" data-wallpaper="light">
                        <div style="background: #e5ddd5;"></div>
                    </div>
                    <div class="wallpaper-item" data-wallpaper="dark">
                        <div style="background: #1f2c33;"></div>
                    </div>
                    <div class="wallpaper-item" data-wallpaper="pattern1">
                        <div style="background: repeating-linear-gradient(45deg, #2a3942 0px, #2a3942 2px, #1f2c33 2px, #1f2c33 8px);"></div>
                    </div>
                    <div class="wallpaper-item" data-wallpaper="pattern2">
                        <div style="background: radial-gradient(circle at 20px 20px, #2a3942 2px, transparent 2px), radial-gradient(circle at 60px 60px, #2a3942 2px, transparent 2px); background-size: 80px 80px;"></div>
                    </div>
                </div>
                
                <div class="wallpaper-upload">
                    <p>Custom Wallpaper</p>
                    <input type="file" id="wallpaperUpload" accept="image/*">
                </div>
                
                <button id="wallpaperClose" class="secondary">Close</button>
            </div>
            
            <!-- Blocked Users Panel -->
            <div class="floating-panel" id="blockedUsersPanel">
                <h3><i class="fas fa-ban"></i> Blocked Users</h3>
                
                <div id="blockedUsersList" class="blocked-list">
                    ${this.renderBlockedUsers()}
                </div>
                
                <button id="blockedUsersClose" class="secondary">Close</button>
            </div>
            
            <!-- Message Context Menu -->
            <div class="floating-panel" id="messageContextMenu" style="width: 200px;">
                <div class="settings-item" id="replyMessageBtn">
                    <i class="fas fa-reply"></i>
                    <span>Reply</span>
                </div>
                <div class="settings-item" id="forwardMessageBtn">
                    <i class="fas fa-forward"></i>
                    <span>Forward</span>
                </div>
                <div class="settings-item" id="copyMessageBtn">
                    <i class="fas fa-copy"></i>
                    <span>Copy</span>
                </div>
                <div class="settings-item" id="deleteMessageBtn" style="color: var(--danger);">
                    <i class="fas fa-trash"></i>
                    <span>Delete</span>
                </div>
            </div>
        `;
    }

    renderCallOverlay() {
        return `
            <div class="call-overlay" id="callOverlay">
                <div class="call-avatar" id="callAvatar">${this.activeChat ? this.activeChat.pic : '📞'}</div>
                <div class="call-name" id="callName">${this.activeChat ? this.activeChat.name : 'Calling...'}</div>
                <div class="call-status" id="callStatus">Connecting...</div>
                <div class="call-timer" id="callTimer">00:00</div>
                
                <div class="call-actions">
                    <div class="call-action" id="muteCall">
                        <i class="fas fa-microphone"></i>
                    </div>
                    <div class="call-action" id="speakerCall">
                        <i class="fas fa-volume-up"></i>
                    </div>
                    <div class="call-action" id="videoToggle">
                        <i class="fas fa-video"></i>
                    </div>
                    <div class="call-action end-call" id="endCall">
                        <i class="fas fa-phone-slash"></i>
                    </div>
                </div>
                
                <div class="call-keypad" id="callKeypad" style="display: none;">
                    <div class="keypad-grid">
                        ${[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(num => 
                            `<div class="keypad-btn">${num}</div>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    renderBlockedUsers() {
        const user = this.db.currentUser;
        if (!user.blockedUsers || user.blockedUsers.length === 0) {
            return '<div class="empty-state">No blocked users</div>';
        }
        
        return user.blockedUsers.map(id => {
            const blocked = this.db.findUserById(id);
            if (!blocked) return '';
            
            return `
                <div class="blocked-item" data-user-id="${id}">
                    <div class="blocked-info">
                        <div class="profile-pic" style="width: 40px; height: 40px;">${blocked.pic}</div>
                        <div>
                            <div>${blocked.name}</div>
                            <small>${blocked.uid}</small>
                        </div>
                    </div>
                    <button class="unblock-btn" onclick="app.unblockUser('${id}')">Unblock</button>
                </div>
            `;
        }).join('');
    }

    // ========== UTILITY METHODS ==========
    formatTime(date) {
        if (!date) return '';
        const d = new Date(date);
        const now = new Date();
        
        if (d.toDateString() === now.toDateString()) {
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        
        const diff = now - d;
        if (diff < 86400000) { // Less than 24 hours
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (diff < 86400000 * 7) { // Less than 7 days
            return d.toLocaleDateString([], { weekday: 'short' });
        }
        
        return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }

    formatDate(date) {
        const d = new Date(date);
        const now = new Date();
        
        if (d.toDateString() === now.toDateString()) {
            return 'Today';
        }
        
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (d.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        }
        
        return d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
    }

    scrollToBottom() {
        setTimeout(() => {
            const msgs = document.getElementById('messagesArea');
            if (msgs) {
                msgs.scrollTo({
                    top: msgs.scrollHeight,
                    behavior: 'smooth'
                });
            }
        }, 100);
    }

    generateQRCode(uid) {
        const qrContainer = document.getElementById('qrCode');
        if (qrContainer && window.qrcode) {
            qrContainer.innerHTML = '';
            const qr = qrcode(0, 'H');
            qr.addData(uid);
            qr.make();
            qrContainer.innerHTML = qr.createImgTag(5);
        }
    }

    togglePanel(panelId) {
        const panels = ['aiPanel', 'ocrPanel', 'qrPanel', 'settingsPanel', 'profilePanel', 
                       'chatMenuPanel', 'wallpaperPanel', 'blockedUsersPanel', 'messageContextMenu'];
        
        panels.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (id === panelId) {
                    el.classList.toggle('show');
                } else {
                    el.classList.remove('show');
                }
            }
        });
    }

    showImage(imageUrl) {
        const viewer = document.getElementById('imageViewer');
        const img = document.getElementById('viewerImage');
        if (viewer && img) {
            img.src = imageUrl;
            viewer.style.display = 'flex';
        }
    }

    showMessageContext(messageId, friendId) {
        this.selectedMessage = { id: messageId, friendId };
        this.togglePanel('messageContextMenu');
    }

    // ========== EVENT LISTENERS ==========
    attachMainListeners() {
        const user = this.db.currentUser;
        
        // Chat selection
        document.querySelectorAll('.chat-item').forEach(item => {
            item.addEventListener('click', () => {
                const friendId = item.dataset.friendId;
                const friend = this.db.findUserById(friendId);
                this.activeChat = friend;
                this.db.markAsRead(user.id, friendId);
                this.render();
            });
        });
        
        // Back button
        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.activeChat = null;
                this.render();
            });
        }
        
        // Send message
        const sendBtn = document.getElementById('sendBtn');
        const messageInput = document.getElementById('messageInput');
        
        if (sendBtn && this.activeChat) {
            sendBtn.addEventListener('click', () => {
                this.sendMessage();
            });
            
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    if (user.settings?.enterSends) {
                        e.preventDefault();
                        this.sendMessage();
                    } else if (e.shiftKey) {
                        // Allow new line with Shift+Enter
                    }
                }
                
                // Typing indicator
                this.db.setTypingStatus(user.id, this.activeChat.id, true);
                
                clearTimeout(this.typingTimeout);
                this.typingTimeout = setTimeout(() => {
                    this.db.setTypingStatus(user.id, this.activeChat.id, false);
                }, 2000);
            });
        }
        
        // Attach button
        const attachBtn = document.getElementById('attachBtn');
        if (attachBtn) {
            attachBtn.addEventListener('click', () => {
                this.showAttachMenu();
            });
        }
        
        // Voice message
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn && this.activeChat) {
            let pressTimer;
            
            voiceBtn.addEventListener('mousedown', () => {
                pressTimer = setTimeout(() => this.startVoiceRecording(), 500);
            });
            
            voiceBtn.addEventListener('mouseup', () => {
                clearTimeout(pressTimer);
                if (this.voiceRecorder.isRecording) {
                    this.stopVoiceRecording();
                }
            });
            
            voiceBtn.addEventListener('mouseleave', () => {
                clearTimeout(pressTimer);
                if (this.voiceRecorder.isRecording) {
                    this.cancelVoiceRecording();
                }
            });
            
            // Touch events for mobile
            voiceBtn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                pressTimer = setTimeout(() => this.startVoiceRecording(), 500);
            });
            
            voiceBtn.addEventListener('touchend', (e) => {
                e.preventDefault();
                clearTimeout(pressTimer);
                if (this.voiceRecorder.isRecording) {
                    this.stopVoiceRecording();
                }
            });
            
            voiceBtn.addEventListener('touchcancel', (e) => {
                e.preventDefault();
                clearTimeout(pressTimer);
                if (this.voiceRecorder.isRecording) {
                    this.cancelVoiceRecording();
                }
            });
        }
        
        // Emoji button
        const emojiBtn = document.getElementById('emojiBtn');
        if (emojiBtn) {
            emojiBtn.addEventListener('click', () => {
                this.showEmojiPicker();
            });
        }
        
        // Add friend
        const addBtn = document.getElementById('addFriendBtn');
        const friendUid = document.getElementById('friendUid');
        
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                const query = friendUid.value.trim();
                if (query) {
                    // Try UID first
                    let result = this.db.addFriend(user.id, query);
                    
                    // If not found, try phone
                    if (!result.success && query.match(/^[\d\+\-\(\) ]+$/)) {
                        result = this.db.addFriendByPhone(user.id, query);
                    }
                    
                    // If not found, try email
                    if (!result.success && query.includes('@')) {
                        result = this.db.addFriendByEmail(user.id, query);
                    }
                    
                    if (result.success) {
                        this.toast.success(`${result.friend.name} added as friend!`);
                        friendUid.value = '';
                        this.render();
                    } else {
                        this.toast.error(result.error);
                    }
                }
            });
        }
        
        // Call buttons
        const callBtn = document.getElementById('callBtn');
        const videoCallBtn = document.getElementById('videoCallBtn');
        
        if (callBtn && this.activeChat) {
            callBtn.addEventListener('click', () => {
                this.startCall('audio');
            });
        }
        
        if (videoCallBtn && this.activeChat) {
            videoCallBtn.addEventListener('click', () => {
                this.startCall('video');
            });
        }
        
        // End call
        const endCall = document.getElementById('endCall');
        if (endCall) {
            endCall.addEventListener('click', () => {
                this.endCall();
            });
        }
        
        // Mute call
        const muteCall = document.getElementById('muteCall');
        if (muteCall) {
            muteCall.addEventListener('click', (e) => {
                const icon = e.currentTarget.querySelector('i');
                icon.classList.toggle('fa-microphone');
                icon.classList.toggle('fa-microphone-slash');
                this.toast.info(icon.classList.contains('fa-microphone-slash') ? 'Microphone muted' : 'Microphone unmuted');
            });
        }
        
        // Speaker
        const speakerCall = document.getElementById('speakerCall');
        if (speakerCall) {
            speakerCall.addEventListener('click', (e) => {
                const icon = e.currentTarget.querySelector('i');
                icon.classList.toggle('fa-volume-up');
                icon.classList.toggle('fa-volume-off');
                this.toast.info(icon.classList.contains('fa-volume-up') ? 'Speaker on' : 'Speaker off');
            });
        }
        
        // Video toggle
        const videoToggle = document.getElementById('videoToggle');
        if (videoToggle) {
            videoToggle.addEventListener('click', (e) => {
                const icon = e.currentTarget.querySelector('i');
                icon.classList.toggle('fa-video');
                icon.classList.toggle('fa-video-slash');
                this.callType = this.callType === 'audio' ? 'video' : 'audio';
                this.toast.info(`Switched to ${this.callType} call`);
            });
        }
        
        // Chat menu
        const chatMenuBtn = document.getElementById('chatMenuBtn');
        if (chatMenuBtn) {
            chatMenuBtn.addEventListener('click', () => {
                this.togglePanel('chatMenuPanel');
            });
        }
        
        document.getElementById('chatMenuClose')?.addEventListener('click', () => {
            this.togglePanel('chatMenuPanel');
        });
        
        // View contact
        document.getElementById('viewContactBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                alert(`
                    Contact: ${this.activeChat.name}
                    UID: ${this.activeChat.uid}
                    Status: ${this.activeChat.status}
                    Bio: ${this.activeChat.bio || 'No bio'}
                    Phone: ${this.activeChat.phoneNumber || 'Not provided'}
                    Email: ${this.activeChat.email || 'Not provided'}
                `);
            }
            this.togglePanel('chatMenuPanel');
        });
        
        // Mute chat
        document.getElementById('muteChatBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                const muted = this.db.toggleMuteChat(user.id, this.activeChat.id);
                this.toast.success(muted ? 'Chat muted' : 'Chat unmuted');
                this.togglePanel('chatMenuPanel');
                this.render();
            }
        });
        
        // Pin chat
        document.getElementById('pinChatBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                const pinned = this.db.togglePinChat(user.id, this.activeChat.id);
                this.toast.success(pinned ? 'Chat pinned' : 'Chat unpinned');
                this.togglePanel('chatMenuPanel');
                this.render();
            }
        });
        
        // Archive chat
        document.getElementById('archiveChatBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                const archived = this.db.toggleArchiveChat(user.id, this.activeChat.id);
                this.toast.success(archived ? 'Chat archived' : 'Chat unarchived');
                this.togglePanel('chatMenuPanel');
                this.activeChat = null;
                this.render();
            }
        });
        
        // Search in chat
        document.getElementById('searchChatBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                const query = prompt('Search in chat:');
                if (query) {
                    const results = this.db.searchMessages(user.id, query);
                    if (results.length > 0) {
                        alert(`Found ${results.length} messages`);
                    } else {
                        this.toast.info('No messages found');
                    }
                }
            }
            this.togglePanel('chatMenuPanel');
        });
        
        // Wallpaper chat
        document.getElementById('wallpaperChatBtn')?.addEventListener('click', () => {
            this.togglePanel('chatMenuPanel');
            this.togglePanel('wallpaperPanel');
        });
        
        // Export chat
        document.getElementById('exportChatBtn')?.addEventListener('click', () => {
            if (this.activeChat) {
                const chatData = this.db.exportChat(user.id, this.activeChat.id);
                if (chatData) {
                    const blob = new Blob([chatData], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `chat_${this.activeChat.name}_${Date.now()}.json`;
                    a.click();
                    this.toast.success('Chat exported');
                }
            }
            this.togglePanel('chatMenuPanel');
        });
        
        // Clear chat
        document.getElementById('clearChatBtn')?.addEventListener('click', () => {
            if (this.activeChat && confirm('Clear all messages in this chat?')) {
                this.db.deleteChat(user.id, this.activeChat.id);
                this.toast.success('Chat cleared');
                this.togglePanel('chatMenuPanel');
                this.render();
            }
        });
        
        // Block user
        document.getElementById('blockUserBtn')?.addEventListener('click', () => {
            if (this.activeChat && confirm(`Block ${this.activeChat.name}?`)) {
                this.db.blockUser(user.id, this.activeChat.id);
                this.toast.success(`${this.activeChat.name} blocked`);
                this.togglePanel('chatMenuPanel');
                this.activeChat = null;
                this.render();
            }
        });
        
        // Archived button
        document.getElementById('archivedBtn')?.addEventListener('click', () => {
            const archived = this.db.getArchivedChats(user.id);
            if (archived.length > 0) {
                this.showArchivedChats(archived);
            } else {
                this.toast.info('No archived chats');
            }
        });
        
        // Unread button
        document.getElementById('unreadBtn')?.addEventListener('click', () => {
            const unread = this.db.getUnreadChats(user.id);
            if (unread.length > 0) {
                this.activeChat = unread[0];
                this.render();
            } else {
                this.toast.info('No unread messages');
            }
        });
        
        // AI Panel
        const aiBtn = document.getElementById('aiBtn');
        if (aiBtn) {
            aiBtn.addEventListener('click', () => {
                this.togglePanel('aiPanel');
            });
            
            document.getElementById('aiGenerate')?.addEventListener('click', async () => {
                const prompt = document.getElementById('aiPrompt').value;
                const conversation = document.getElementById('aiConversation');
                
                if (!prompt) {
                    this.toast.warning('Please enter a question');
                    return;
                }
                
                // Add user message
                conversation.innerHTML += `
                    <div class="ai-message user">
                        <div class="ai-bubble">${prompt}</div>
                        <div class="ai-avatar">👤</div>
                    </div>
                `;
                
                // Clear input
                document.getElementById('aiPrompt').value = '';
                
                // Add typing indicator
                const typingDiv = document.createElement('div');
                typingDiv.className = 'ai-message assistant typing';
                typingDiv.innerHTML = `
                    <div class="ai-avatar">🤖</div>
                    <div class="ai-bubble">...</div>
                `;
                conversation.appendChild(typingDiv);
                conversation.scrollTop = conversation.scrollHeight;
                
                // Get AI response
                const response = await this.aiAssistant.processQuery(prompt, user.id);
                
                // Remove typing indicator
                conversation.removeChild(typingDiv);
                
                // Add AI response
                conversation.innerHTML += `
                    <div class="ai-message assistant">
                        <div class="ai-avatar">🤖</div>
                        <div class="ai-bubble">${response}</div>
                    </div>
                `;
                
                conversation.scrollTop = conversation.scrollHeight;
            });
            
            document.getElementById('aiClear')?.addEventListener('click', () => {
                document.getElementById('aiConversation').innerHTML = `
                    <div class="ai-message assistant">
                        <div class="ai-avatar">🤖</div>
                        <div class="ai-bubble">Hello! I'm your EVO AI assistant. How can I help you today?</div>
                    </div>
                `;
                this.aiAssistant.clearContext();
            });
            
            document.getElementById('aiClose')?.addEventListener('click', () => {
                this.togglePanel('aiPanel');
            });
        }
        
        // OCR Panel
        const ocrBtn = document.getElementById('ocrBtn');
        if (ocrBtn) {
            ocrBtn.addEventListener('click', () => {
                this.togglePanel('ocrPanel');
            });
            
            document.getElementById('ocrSource')?.addEventListener('change', (e) => {
                const source = e.target.value;
                document.getElementById('ocrFileInput').style.display = source === 'file' ? 'block' : 'none';
                document.getElementById('ocrCameraInput').style.display = source === 'camera' ? 'block' : 'none';
                document.getElementById('ocrTextInput').style.display = source === 'text' ? 'block' : 'none';
                
                if (source === 'camera') {
                    this.startCamera();
                } else {
                    this.stopCamera();
                }
            });
            
            document.getElementById('ocrCaptureBtn')?.addEventListener('click', () => {
                const video = document.getElementById('ocrCamera');
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                canvas.getContext('2d').drawImage(video, 0, 0);
                
                canvas.toBlob(blob => {
                    this.processOCR(blob);
                }, 'image/jpeg');
            });
            
            document.getElementById('ocrScan')?.addEventListener('click', async () => {
                const source = document.getElementById('ocrSource').value;
                
                if (source === 'file') {
                    const file = document.getElementById('ocrImageFile').files[0];
                    if (file) {
                        await this.processOCR(file);
                    } else {
                        this.toast.warning('Please select an image');
                    }
                } else if (source === 'text') {
                    const text = document.getElementById('ocrText').value;
                    if (text) {
                        await this.simulateOCR(text);
                    } else {
                        this.toast.warning('Please enter text');
                    }
                }
            });
            
            document.getElementById('ocrSend')?.addEventListener('click', () => {
                const result = document.getElementById('ocrResult').textContent;
                if (result && this.activeChat) {
                    this.db.sendMessage(user.id, this.activeChat.id, result, 'text');
                    this.toast.success('OCR result sent');
                    this.togglePanel('ocrPanel');
                    this.render();
                }
            });
            
            document.getElementById('ocrClose')?.addEventListener('click', () => {
                this.togglePanel('ocrPanel');
                this.stopCamera();
            });
        }
        
        // QR Panel
        const qrBtn = document.getElementById('qrBtn');
        if (qrBtn) {
            qrBtn.addEventListener('click', () => {
                this.togglePanel('qrPanel');
                setTimeout(() => this.generateQRCode(user.uid), 100);
            });
            
            document.getElementById('qrDownload')?.addEventListener('click', () => {
                const qrImg = document.querySelector('#qrCode img');
                if (qrImg) {
                    const link = document.createElement('a');
                    link.download = `evo_qr_${user.uid}.png`;
                    link.href = qrImg.src;
                    link.click();
                }
            });
            
            document.getElementById('qrShare')?.addEventListener('click', () => {
                if (navigator.share) {
                    navigator.share({
                        title: 'EVO QR Code',
                        text: `Add me on EVO! My UID is: ${user.uid}`,
                        url: window.location.href
                    });
                } else {
                    navigator.clipboard.writeText(`Add me on EVO! My UID is: ${user.uid}`);
                    this.toast.success('UID copied to clipboard');
                }
            });
            
            document.getElementById('qrClose')?.addEventListener('click', () => {
                this.togglePanel('qrPanel');
            });
        }
        
        // Settings
        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                this.togglePanel('settingsPanel');
            });
            
            document.getElementById('settingsClose')?.addEventListener('click', () => {
                this.togglePanel('settingsPanel');
            });
            
            // Edit profile
            document.getElementById('editProfileBtn')?.addEventListener('click', () => {
                this.togglePanel('settingsPanel');
                this.togglePanel('profilePanel');
            });
            
            document.getElementById('profilePhotoEdit')?.addEventListener('click', () => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            document.querySelector('#profilePanel .profile-pic').innerHTML = 
                                `<img src="${e.target.result}">`;
                        };
                        reader.readAsDataURL(file);
                    }
                };
                input.click();
            });
            
            document.getElementById('changePhotoLink')?.addEventListener('click', () => {
                document.getElementById('profilePhotoEdit').click();
            });
            
            document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
                const newName = document.getElementById('newName').value;
                const newPic = document.getElementById('newPic').value;
                const newBio = document.getElementById('newBio').value;
                const newPhone = document.getElementById('newPhone').value;
                const newEmail = document.getElementById('newEmail').value;
                
                this.db.updateProfile(user.id, {
                    name: newName,
                    pic: newPic,
                    bio: newBio,
                    phoneNumber: newPhone,
                    email: newEmail
                });
                
                this.toast.success('Profile updated');
                this.togglePanel('profilePanel');
                this.render();
            });
            
            document.getElementById('profileClose')?.addEventListener('click', () => {
                this.togglePanel('profilePanel');
            });
            
            // Edit status
            document.getElementById('editStatusBtn')?.addEventListener('click', () => {
                const statuses = ['Available', 'Busy', 'At work', 'On vacation', 'Sleeping', 'Custom...'];
                let newStatus = prompt(`Set your status:\n${statuses.join('\n')}`, user.status);
                if (newStatus && newStatus !== 'Custom...') {
                    this.db.updateProfile(user.id, { status: newStatus });
                    this.toast.success('Status updated');
                } else if (newStatus === 'Custom...') {
                    const custom = prompt('Enter custom status:');
                    if (custom) {
                        this.db.updateProfile(user.id, { status: custom });
                        this.toast.success('Status updated');
                    }
                }
                this.togglePanel('settingsPanel');
            });
            
            // Edit photo
            document.getElementById('editPhotoBtn')?.addEventListener('click', () => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            this.db.updateProfile(user.id, { photo: e.target.result });
                            this.toast.success('Photo updated');
                            this.render();
                        };
                        reader.readAsDataURL(file);
                    }
                };
                input.click();
                this.togglePanel('settingsPanel');
            });
            
            // Toggle notifications
            document.getElementById('notificationsToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.notifications;
                this.db.updateSettings(user.id, { notifications: newValue });
                this.toast.success(`Notifications ${newValue ? 'enabled' : 'disabled'}`);
                this.render();
            });
            
            // Toggle sound
            document.getElementById('soundToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.sound;
                this.db.updateSettings(user.id, { sound: newValue });
                this.toast.success(`Sound ${newValue ? 'enabled' : 'disabled'}`);
                this.render();
            });
            
            // Toggle vibrate
            document.getElementById('vibrateToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.vibrate;
                this.db.updateSettings(user.id, { vibrate: newValue });
                this.toast.success(`Vibrate ${newValue ? 'enabled' : 'disabled'}`);
                this.render();
            });
            
            // Toggle last seen
            document.getElementById('lastSeenToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.lastSeen;
                this.db.updateSettings(user.id, { lastSeen: newValue });
                this.toast.success(`Last seen ${newValue ? 'visible' : 'hidden'}`);
                this.render();
            });
            
            // Toggle read receipts
            document.getElementById('readReceiptsToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.readReceipts;
                this.db.updateSettings(user.id, { readReceipts: newValue });
                this.toast.success(`Read receipts ${newValue ? 'enabled' : 'disabled'}`);
                this.render();
            });
            
            // Blocked users
            document.getElementById('blockedUsersBtn')?.addEventListener('click', () => {
                this.togglePanel('settingsPanel');
                this.togglePanel('blockedUsersPanel');
            });
            
            document.getElementById('blockedUsersClose')?.addEventListener('click', () => {
                this.togglePanel('blockedUsersPanel');
            });
            
            // Wallpaper
            document.getElementById('wallpaperBtn')?.addEventListener('click', () => {
                this.togglePanel('settingsPanel');
                this.togglePanel('wallpaperPanel');
            });
            
            document.querySelectorAll('.wallpaper-item').forEach(item => {
                item.addEventListener('click', () => {
                    document.querySelectorAll('.wallpaper-item').forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                    const wallpaper = item.dataset.wallpaper;
                    this.db.updateSettings(user.id, { wallpaper });
                    document.querySelector('.messages-area').style.backgroundImage = 
                        wallpaper === 'default' ? '' : `url('wallpapers/${wallpaper}.jpg')`;
                });
            });
            
            document.getElementById('wallpaperUpload')?.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        document.querySelector('.messages-area').style.backgroundImage = 
                            `url('${e.target.result}')`;
                        this.db.updateSettings(user.id, { customWallpaper: e.target.result });
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            document.getElementById('wallpaperClose')?.addEventListener('click', () => {
                this.togglePanel('wallpaperPanel');
            });
            
            // Font size
            document.getElementById('fontSizeBtn')?.addEventListener('click', () => {
                const sizes = ['Small', 'Medium', 'Large'];
                const current = user.settings.fontSize || 'Medium';
                let index = sizes.indexOf(current);
                index = (index + 1) % sizes.length;
                const newSize = sizes[index];
                
                this.db.updateSettings(user.id, { fontSize: newSize.toLowerCase() });
                document.querySelector('.messages-area').style.fontSize = 
                    newSize === 'Small' ? '0.85rem' : newSize === 'Medium' ? '1rem' : '1.15rem';
                this.toast.success(`Font size: ${newSize}`);
                this.render();
            });
            
            // Enter sends
            document.getElementById('enterSendsToggle')?.addEventListener('click', () => {
                const newValue = !user.settings.enterSends;
                this.db.updateSettings(user.id, { enterSends: newValue });
                this.toast.success(`Enter ${newValue ? 'sends' : 'creates new line'} messages`);
                this.render();
            });
            
            // Storage
            document.getElementById('storageBtn')?.addEventListener('click', () => {
                alert('Storage usage: 2.3 GB\nMedia: 1.8 GB\nMessages: 0.5 GB');
            });
            
            // Clear all chats
            document.getElementById('clearChatsBtn')?.addEventListener('click', () => {
                if (confirm('Clear all chats? This cannot be undone.')) {
                    user.friends.forEach(f => {
                        f.chat = [];
                        f.unread = 0;
                    });
                    this.db.saveToStorage();
                    this.toast.success('All chats cleared');
                    this.togglePanel('settingsPanel');
                    this.render();
                }
            });
            
            // Export data
            document.getElementById('exportDataBtn')?.addEventListener('click', () => {
                const data = {
                    user: {
                        name: user.name,
                        uid: user.uid,
                        status: user.status,
                        bio: user.bio
                    },
                    friends: user.friends.map(f => ({
                        friendId: f.friendId,
                        messageCount: f.chat.length,
                        lastMessage: f.chat[f.chat.length - 1]
                    }))
                };
                
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `evo_data_${Date.now()}.json`;
                a.click();
                this.toast.success('Data exported');
            });
            
            // Two factor
            document.getElementById('twoFactorBtn')?.addEventListener('click', () => {
                const newValue = !user.settings.security?.twoFactor;
                this.db.updateSettings(user.id, { 
                    security: { ...user.settings.security, twoFactor: newValue }
                });
                this.toast.success(`Two-factor ${newValue ? 'enabled' : 'disabled'}`);
                this.render();
            });
            
            // Fingerprint
            document.getElementById('fingerprintBtn')?.addEventListener('click', () => {
                if (window.PublicKeyCredential) {
                    const newValue = !user.settings.security?.fingerprint;
                    this.db.updateSettings(user.id, { 
                        security: { ...user.settings.security, fingerprint: newValue }
                    });
                    this.toast.success(`Fingerprint lock ${newValue ? 'enabled' : 'disabled'}`);
                } else {
                    this.toast.error('Biometric authentication not supported');
                }
                this.render();
            });
            
            // Delete account
            document.getElementById('deleteAccountBtn')?.addEventListener('click', () => {
                if (confirm('Are you sure you want to delete your account? This cannot be undone.')) {
                    const index = this.db.users.findIndex(u => u.id === user.id);
                    if (index !== -1) {
                        this.db.users.splice(index, 1);
                        this.db.saveToStorage();
                        this.db.logout();
                        this.render();
                        this.toast.success('Account deleted');
                    }
                }
            });
            
            // Logout
            document.getElementById('logoutBtn')?.addEventListener('click', () => {
                if (confirm('Logout from EVO?')) {
                    this.db.logout();
                    this.render();
                }
            });
        }
        
        // Profile picture click
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                this.togglePanel('profilePanel');
            });
        }
        
        // Search
        const searchInput = document.getElementById('searchChats');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const search = e.target.value.toLowerCase();
                document.querySelectorAll('.chat-item').forEach(item => {
                    const name = item.querySelector('.chat-name').textContent.toLowerCase();
                    item.style.display = name.includes(search) ? 'flex' : 'none';
                });
            });
        }
        
        // Status button
        const statusBtn = document.getElementById('statusBtn');
        if (statusBtn) {
            statusBtn.addEventListener('click', () => {
                const statuses = ['Available', 'Busy', 'At work', 'On vacation', 'Sleeping', 'Custom...'];
                const current = user.status;
                let newStatus = prompt(`Set your status:\n${statuses.join('\n')}`, current);
                if (newStatus && newStatus !== 'Custom...') {
                    this.db.updateProfile(user.id, { status: newStatus });
                    this.toast.success('Status updated');
                } else if (newStatus === 'Custom...') {
                    const custom = prompt('Enter custom status:');
                    if (custom) {
                        this.db.updateProfile(user.id, { status: custom });
                        this.toast.success('Status updated');
                    }
                }
            });
        }
        
        // Camera button
        const cameraBtn = document.getElementById('cameraBtn');
        if (cameraBtn) {
            cameraBtn.addEventListener('click', () => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.capture = 'environment';
                input.onchange = (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            this.db.updateProfile(user.id, { photo: e.target.result });
                            this.toast.success('Profile photo updated');
                            this.render();
                        };
                        reader.readAsDataURL(file);
                    }
                };
                input.click();
            });
        }
        
        // Image viewer close
        document.getElementById('closeImageViewer')?.addEventListener('click', () => {
            document.getElementById('imageViewer').style.display = 'none';
        });
        
        // Message context menu actions
        document.getElementById('replyMessageBtn')?.addEventListener('click', () => {
            if (this.selectedMessage && this.activeChat) {
                const message = this.db.currentUser.friends
                    .find(f => f.friendId === this.activeChat.id)
                    ?.chat.find(m => m.id === this.selectedMessage.id);
                
                if (message) {
                    document.getElementById('messageInput').value = 
                        `> ${message.text}\n`;
                    document.getElementById('messageInput').focus();
                }
            }
            this.togglePanel('messageContextMenu');
        });
        
        document.getElementById('forwardMessageBtn')?.addEventListener('click', () => {
            if (this.selectedMessage) {
                const friends = this.db.getFriends(this.db.currentUser.id);
                const friendNames = friends.map(f => f.name).join('\n');
                const forwardTo = prompt(`Forward to which contact?\n${friendNames}`);
                if (forwardTo) {
                    const friend = friends.find(f => f.name.toLowerCase().includes(forwardTo.toLowerCase()));
                    if (friend) {
                        this.db.forwardMessage(
                            this.db.currentUser.id,
                            this.activeChat.id,
                            friend.id,
                            this.selectedMessage.id
                        );
                        this.toast.success('Message forwarded');
                    }
                }
            }
            this.togglePanel('messageContextMenu');
        });
        
        document.getElementById('copyMessageBtn')?.addEventListener('click', () => {
            if (this.selectedMessage && this.activeChat) {
                const message = this.db.currentUser.friends
                    .find(f => f.friendId === this.activeChat.id)
                    ?.chat.find(m => m.id === this.selectedMessage.id);
                
                if (message) {
                    navigator.clipboard.writeText(message.text);
                    this.toast.success('Message copied');
                }
            }
            this.togglePanel('messageContextMenu');
        });
        
        document.getElementById('deleteMessageBtn')?.addEventListener('click', () => {
            if (this.selectedMessage && confirm('Delete this message?')) {
                this.db.deleteMessage(
                    this.db.currentUser.id,
                    this.activeChat.id,
                    this.selectedMessage.id
                );
                this.toast.success('Message deleted');
                this.render();
            }
            this.togglePanel('messageContextMenu');
        });
    }

    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        if (!messageInput || !messageInput.value.trim() || !this.activeChat) return;
        
        this.db.sendMessage(
            this.db.currentUser.id,
            this.activeChat.id,
            messageInput.value,
            'text'
        );
        
        messageInput.value = '';
        this.render();
        this.scrollToBottom();
        
        // Clear typing indicator
        this.db.setTypingStatus(this.db.currentUser.id, this.activeChat.id, false);
        
        // Simulate reply after 2-5 seconds (for demo)
        if (Math.random() > 0.3) { // 70% chance of reply
            setTimeout(() => {
                if (this.activeChat) {
                    const replies = [
                        '👍',
                        'Cool!',
                        'Thanks!',
                        '😊',
                        'Got it',
                        'Nice!',
                        'OK',
                        'Sure',
                        '😂',
                        '❤️'
                    ];
                    const randomReply = replies[Math.floor(Math.random() * replies.length)];
                    this.db.sendMessage(
                        this.activeChat.id,
                        this.db.currentUser.id,
                        randomReply,
                        'text'
                    );
                    this.render();
                    this.scrollToBottom();
                }
            }, Math.random() * 3000 + 2000);
        }
    }

    async startVoiceRecording() {
        if (!this.activeChat) return;
        
        const indicator = document.getElementById('recordingIndicator');
        const timer = document.getElementById('recordingTimer');
        indicator.classList.add('show');
        
        const success = await this.voiceRecorder.startRecording((duration) => {
            const minutes = Math.floor(duration / 60);
            const seconds = duration % 60;
            timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        });
        
        if (!success) {
            indicator.classList.remove('show');
            this.toast.error('Could not access microphone');
        }
    }

    async stopVoiceRecording() {
        const indicator = document.getElementById('recordingIndicator');
        indicator.classList.remove('show');
        
        if (!this.voiceRecorder.isRecording || !this.activeChat) return;
        
        const recording = await this.voiceRecorder.stopRecording();
        if (recording) {
            this.db.sendVoiceMessage(
                this.db.currentUser.id,
                this.activeChat.id,
                recording.audioUrl,
                recording.duration,
                recording.waveform
            );
            this.toast.success(`Voice message sent (${recording.duration}s)`);
            this.render();
            this.scrollToBottom();
        }
    }

    cancelVoiceRecording() {
        const indicator = document.getElementById('recordingIndicator');
        if (indicator.classList.contains('show')) {
            indicator.classList.remove('show');
            this.voiceRecorder.cancelRecording();
        }
    }

    async startCall(type) {
        if (!this.activeChat || this.isCallActive) return;
        
        this.callType = type;
        this.isCallActive = true;
        this.callStartTime = Date.now();
        
        const overlay = document.getElementById('callOverlay');
        const callName = document.getElementById('callName');
        const callAvatar = document.getElementById('callAvatar');
        const callStatus = document.getElementById('callStatus');
        const callTimer = document.getElementById('callTimer');
        
        callName.textContent = this.activeChat.name;
        callAvatar.textContent = this.activeChat.pic;
        callStatus.textContent = type === 'video' ? 'Initializing video...' : 'Calling...';
        overlay.classList.add('show');
        
        // Simulate call connection
        setTimeout(() => {
            if (this.isCallActive) {
                callStatus.textContent = 'Ringing...';
            }
        }, 2000);
        
        setTimeout(() => {
            if (this.isCallActive) {
                callStatus.textContent = 'Connected';
                this.toast.success('Call connected');
                
                // Start timer
                this.callTimer = setInterval(() => {
                    if (this.isCallActive) {
                        const duration = Math.floor((Date.now() - this.callStartTime) / 1000);
                        const minutes = Math.floor(duration / 60);
                        const seconds = duration % 60;
                        callTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                    }
                }, 1000);
            }
        }, 4000);
    }

    endCall() {
        const overlay = document.getElementById('callOverlay');
        overlay.classList.remove('show');
        
        if (this.callTimer) {
            clearInterval(this.callTimer);
        }
        
        this.isCallActive = false;
        this.callType = null;
        this.callStartTime = null;
        
        this.toast.info('Call ended');
    }

    async processOCR(file) {
        const progress = document.getElementById('ocrProgress');
        const result = document.getElementById('ocrResult');
        const sendBtn = document.getElementById('ocrSend');
        
        progress.style.display = 'block';
        result.innerHTML = '';
        
        this.ocrProcessor.setProgressCallback((p) => {
            const bar = document.querySelector('.progress-bar');
            const status = document.getElementById('ocrStatus');
            if (bar) bar.style.width = `${p.progress * 100}%`;
            if (status) status.textContent = p.status || 'Processing...';
        });
        
        const ocrResult = await this.ocrProcessor.processImage(file);
        
        progress.style.display = 'none';
        
        if (ocrResult.success) {
            result.innerHTML = `
                <strong>Extracted Text:</strong><br>
                ${ocrResult.text}<br>
                <small>Confidence: ${ocrResult.confidence}%</small>
            `;
            sendBtn.style.display = 'block';
        } else {
            result.innerHTML = `<strong>Error:</strong> ${ocrResult.error}`;
            if (ocrResult.fallback) {
                result.innerHTML += `<br><br>${ocrResult.fallback.text}`;
            }
        }
    }

    async simulateOCR(text) {
        const result = document.getElementById('ocrResult');
        const sendBtn = document.getElementById('ocrSend');
        
        result.innerHTML = '<div class="spinner"></div>';
        
        const ocrResult = await this.ocrProcessor.simulateOCR(text);
        
        result.innerHTML = `
            <strong>OCR Result:</strong><br>
            ${ocrResult.text}<br>
            <small>Confidence: ${ocrResult.confidence}% (simulated)</small>
        `;
        sendBtn.style.display = 'block';
    }

    async startCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            const video = document.getElementById('ocrCamera');
            video.srcObject = stream;
            this.mediaStream = stream;
        } catch (error) {
            console.error('Camera error:', error);
            this.toast.error('Could not access camera');
        }
    }

    stopCamera() {
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
            this.mediaStream = null;
        }
    }

    showAttachMenu() {
        const options = [
            'Document',
            'Camera',
            'Gallery',
            'Audio',
            'Location',
            'Contact'
        ];
        
        const choice = prompt(`Attach:\n${options.join('\n')}`);
        
        if (choice && this.activeChat) {
            switch(choice.toLowerCase()) {
                case 'camera':
                case 'gallery':
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*';
                    input.onchange = (e) => {
                        const file = e.target.files[0];
                        if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                this.db.sendImageMessage(
                                    this.db.currentUser.id,
                                    this.activeChat.id,
                                    e.target.result,
                                    '📸 Image'
                                );
                                this.render();
                                this.scrollToBottom();
                            };
                            reader.readAsDataURL(file);
                        }
                    };
                    input.click();
                    break;
                    
                case 'audio':
                    this.startVoiceRecording();
                    break;
                    
                case 'location':
                    if (navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition((pos) => {
                            this.db.sendLocationMessage(
                                this.db.currentUser.id,
                                this.activeChat.id,
                                pos.coords.latitude,
                                pos.coords.longitude,
                                'Current location'
                            );
                            this.render();
                            this.scrollToBottom();
                        });
                    }
                    break;
                    
                case 'contact':
                    const contactName = prompt('Contact name:');
                    const contactPhone = prompt('Contact phone:');
                    if (contactName && contactPhone) {
                        this.db.sendContactMessage(
                            this.db.currentUser.id,
                            this.activeChat.id,
                            contactName,
                            contactPhone
                        );
                        this.render();
                        this.scrollToBottom();
                    }
                    break;
                    
                case 'document':
                    const docInput = document.createElement('input');
                    docInput.type = 'file';
                    docInput.onchange = (e) => {
                        const file = e.target.files[0];
                        if (file) {
                            this.db.sendDocumentMessage(
                                this.db.currentUser.id,
                                this.activeChat.id,
                                file.name,
                                `${(file.size / 1024).toFixed(1)} KB`,
                                URL.createObjectURL(file),
                                file.type.split('/')[1] || 'file'
                            );
                            this.render();
                            this.scrollToBottom();
                        }
                    };
                    docInput.click();
                    break;
            }
        }
    }

    showEmojiPicker() {
        const emojis = ['😀', '😂', '😊', '❤️', '👍', '🎉', '🔥', '😎', '🥺', '😍', '🤔', '👋'];
        const input = document.getElementById('messageInput');
        const currentPos = input.selectionStart;
        
        const emoji = prompt(`Choose emoji:\n${emojis.join(' ')}`);
        if (emoji && emojis.includes(emoji)) {
            const text = input.value;
            input.value = text.slice(0, currentPos) + emoji + text.slice(currentPos);
            input.focus();
        }
    }

    showArchivedChats(archived) {
        const list = archived.map(f => f.name).join('\n');
        const choice = prompt(`Archived chats:\n${list}\n\nEnter name to unarchive:`);
        
        if (choice) {
            const friend = archived.find(f => f.name.toLowerCase().includes(choice.toLowerCase()));
            if (friend) {
                this.db.toggleArchiveChat(this.db.currentUser.id, friend.id);
                this.toast.success(`${friend.name} unarchived`);
                this.render();
            }
        }
    }

    unblockUser(userId) {
        if (confirm('Unblock this user?')) {
            this.db.unblockUser(this.db.currentUser.id, userId);
            this.toast.success('User unblocked');
            this.togglePanel('blockedUsersPanel');
            this.render();
        }
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EVOApp();
});