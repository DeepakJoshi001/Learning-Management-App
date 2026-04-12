// export const sendNotification = async () => {
//     const response = await fetch('https://api.onesignal.com/notifications', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json; charset=utf-8',
//             'Authorization': 'os_v2_app_ce4vzoj5effd3cd3tzcb5x3tqfwet36eulcedkm7dh3ukl2554bt3pf2m5f35klsij4verwbyev3q3l7o6qafgzaulbjykrezv6oxci', // Found in OneSignal Dashboard Settings > Keys & IDs
//         },
//         body: JSON.stringify({
//             app_id: process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID,
//             included_segments: ["All"], // Or specific 'include_player_ids'
//             headings: { en: 'Achievement Unlocked! 🎉' },
//             contents: { en: 'You have bookmarked 5 courses! Keep exploring to learn more.' },
//         }),
//     });
//     const data = await response.json();
//     console.log(data, "data>>>");
// };
