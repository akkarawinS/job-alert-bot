# import discord
# from discord.ext import commands

# bot = commands.Bot(command_prefix='/chong',intents=discord.Intents.all())

from dotenv import load_dotenv
import os

load_dotenv()

bot_token = os.getenv('BOT_TOKEN')

print(bot_token)