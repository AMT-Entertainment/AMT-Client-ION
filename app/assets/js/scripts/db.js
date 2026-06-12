/**
 * Mock Database Interface for AMT Client ION
 * This simulates interaction with the MySQL backend until it is fully configured.
 */

const MockDB = {
    // Mock Mod Library
    getModLibrary: async () => {
        return [
            {
                id: 1,
                name: 'Simple Voice Chat',
                description: 'A proximity voice chat for Minecraft with a variety of addons that offer additional features and functionalities.',
                logo_url: 'https://cdn.modrinth.com/data/9eGKb6K1/icon.png',
                modrinth_link: 'https://modrinth.com/mod/simple-voice-chat',
                version: '26.1.2',
                direct_download_link: 'https://cdn.modrinth.com/data/9eGKb6K1/versions/DpT86E4Q/voicechat-fabric-2.6.18%2B26.1.2.jar?mr_download_reason=standalone&mr_game_version=26.1.2&mr_loader=fabric',
                type: 'Mod'
            },
            {
                id: 2,
                name: 'Mod Menu',
                description: 'Adds a mods menu to view the list of installed mods.',
                logo_url: 'https://cdn.modrinth.com/data/mOgUt4GM/icon.png',
                modrinth_link: 'https://modrinth.com/mod/modmenu',
                version: '11.0.0',
                direct_download_link: '...',
                type: 'Mod'
            }
        ];
    },

    // Mock Server Voting
    voteForServer: async (serverIp, uuid) => {
        console.log(`Voting for ${serverIp} by user ${uuid}`);
        return { success: true };
    }
};

module.exports = MockDB;
