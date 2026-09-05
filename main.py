import discord
from discord.ext import commands
from dotenv import load_dotenv
import os

load_dotenv()

print(discord.__version__)
bot = commands.Bot(command_prefix='/chong',intents=discord.Intents.all())


bot_token = os.getenv('BOT_TOKEN')

@bot.event

async def on_ready():
    print('Bot online!')


bot.run(bot_token)