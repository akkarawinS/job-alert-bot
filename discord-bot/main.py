import discord
from discord.ext import commands
from dotenv import load_dotenv
import os

load_dotenv()

print(discord.__version__)
bot = commands.Bot(command_prefix='/chong',intents=discord.Intents.all())


bot_token = os.getenv('BOT_TOKEN')

@bot.event
async def on_member_join(member):
    channel = bot.get_channel(1545700904559312977)
    welcome_text = f'Welcome to my server {member.mention}!'
    await channel.send(welcome_text)



async def on_ready():
    print('Bot online!')


bot.run(bot_token)