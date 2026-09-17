// export const sendJobNotification = async (job: {
//     jobId: string;
//     title: string;
//     company: string;
//     location: string;
//     salary: string;
//     url: string;
// }) => {

//     const webhookUrl = process.env.DISCORD_WEBHOOK;

//     if (!webhookUrl) {
//         throw new Error("Discord webhook URL is not defined");
//     }

//     const response = await fetch(webhookUrl, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//             content: `🔔 **New Job Alert!**

// **${job.title}**
// 🏢 ${job.company}
// 📍 ${job.location || "Not specified"}
// 💰 ${job.salary || "Not specified"}

// 🔗 ${job.url}`
//         })
//     });

//     if (!response.ok) {
//         throw new Error(
//             `Discord webhook failed: ${response.status}`
//         );
//     }
// };


export const sendJobNotification = async (job: {
    jobId: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    url: string;
    datePost: string;
}) => {

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
        throw new Error("Discord webhook URL is not defined");
    }

    const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "Job Collector",

            embeds: [
                {
                    title: "🔔 New Job Found!",
                    description: `**${job.title}**`,

                    url: job.url,

                    fields: [
                        {
                            name: "🏢 Company",
                            value: job.company || "Not specified",
                            inline: true
                        },
                        {
                            name: "📍 Location",
                            value: job.location || "Not specified",
                            inline: true
                        },
                        {
                            name: "💰 Salary",
                            value: job.salary || "Not specified",
                            inline: true
                        }
                    ],

                    footer: {
                        text: `Job ID: ${job.jobId}`
                    },

                    timestamp: new Date().toISOString()
                }
            ]
        })
    });

    if (!response.ok) {
        throw new Error(
            `Discord webhook failed: ${response.status}`
        );
    }
};