const { 
  Client, 
  GatewayIntentBits, 
  Partials,
  PermissionsBitField, 
  EmbedBuilder, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle, 
  StringSelectMenuBuilder, 
  ComponentType,
  ChannelType 
} = require('discord.js');
const { Agent, setGlobalDispatcher } = require('undici');
const express = require('express');
const fs = require('fs');
const path = require('path');

setGlobalDispatcher(new Agent({ connect: { timeout: 60000 } }));

const app = express();
const PORT = process.env.PORT || 10000;

app.get('/', (req, res) => res.send('Bot de Notificação e Liga Online!'));

app.listen(PORT, () => console.log(`[Express] Servidor ativo na porta ${PORT}`));

const DB_PATH = path.join(__dirname, 'league_config.json');

const CUP_TIED_ROLE_ID = '1572396208482426910';
const DEFAULT_ASSISTANT_ROLE_ID = '1565186858382528593';
const DEFAULT_CLUB_OWNER_ROLE_ID = '1548868495138361414';
const VERIFIED_ROLE_ID = '1526089498570522666';

const STAFF_TEST_ROLE_ID = '1558230381868752906';
const STAFF_ROLE_ID = '1527141858239709234';

const TICKET_CATEGORY_ID = '1463015225241632788';

const TICKET_THUMBNAIL = 'https://cdn.discordapp.com/icons/1463007976670498900/a_2fc2b2afa81fdc27762088d5dab31498.gif?size=256';

const DEFAULT_TEAMS = [
  // First Division
  { roleId: '1564789698206105710', emoji: '<:LDU:1564774805000028200>' },
  { roleId: '1564785716544798840', emoji: '<:ATL:1564783248045899919>' },
  { roleId: '1564786818908422296', emoji: '<:BOT:1564775109930123284>' },
  { roleId: '1564786169970032780', emoji: '<:SAN:1564775453905129563>' },
  { roleId: '1564785981121626263', emoji: '<:FLA:1564775631441629204>' },
  { roleId: '1564785871188795452', emoji: '<:PAL:1564780090271731792>' },
  { roleId: '1564787632259473418', emoji: '<:BOC:1564780041076867192>' },
  { roleId: '1564787003944341554', emoji: '<:RIV:1564783161060098169>' },
  { roleId: '1564789215139594461', emoji: '<:BAR:1564783200096624660>' },
  { roleId: '1566819434943873034', emoji: '<:FLU:1560387904792961106>' },

  // Second Division
  { roleId: '1564786340976005302', emoji: '<:INT:1564774876743602318>' },
  { roleId: '1564787980995133630', emoji: '<:COL:1564775004585992332>' },
  { roleId: '1564786650893258902', emoji: '<:VAS:1564783286843088978>' },
  { roleId: '1564786498123866366', emoji: '<:NAC:1564775403753701406>' },
  { roleId: '1564786209216135289', emoji: '<:SAO:1564775509139918858>' },
  { roleId: '1564785794961383606', emoji: '<:COR:1564775743399927898>' },
  { roleId: '1564787552240541777', emoji: '<:PEN:1564784455980159037>' },
  { roleId: '1564786436539154574', emoji: '<:GRE:1564775847385108490>' },

  // Third Division
  { roleId: '1564789481452863640', emoji: '<:ARG:1564779767796994109>' },
  { roleId: '1564786079452766248', emoji: '<:SPOR:1564774740474990643>' },
  { roleId: '1564788212193435768', emoji: '<:CER:1564779984424411486>' },
  { roleId: '1564787179698528358', emoji: '<:UNV:1564779922872860893>' },
  { roleId: '1564788393756467350', emoji: '<:ALL:1564779850143637564>' },
  { roleId: '1564787319850934372', emoji: '<:EST:1564775346300264538>' },
  { roleId: '1564787439585726565', emoji: '<:LAN:1564775555096645733>' },
  { roleId: '1565211049618309191', emoji: '<:BOL:1565211446902526103>' },

  // Champions League (Os 16 últimos)
  { roleId: '1566286333637562419', emoji: '<:RMA:1566280843985420338>' },
  { roleId: '1566286621425541270', emoji: '<:BAR:1566279808277553232>' },
  { roleId: '1566286802527060058', emoji: '<:PSG:1566282052561674270>' },
  { roleId: '1566286996287000586', emoji: '<:ARS:1566279585820180500>' },
  { roleId: '1566287128982327306', emoji: '<:CITY:1566280933496324096>' },
  { roleId: '1566287273157337148', emoji: '<:MAN:1566280260864049213>' },
  { roleId: '1566287470046347344', emoji: '<:BAY:1566279844105297940>' },
  { roleId: '1566287719124967474', emoji: '<:AMI:1566282529240125581>' },
  { roleId: '1566287936993890354', emoji: '<:INT:1566280059214372865>' },
  { roleId: '1566288125976649889', emoji: '<:POR:1566280308125339849>' },
  { roleId: '1566288328813449246', emoji: '<:SPO:1566280895499993271>' },
  { roleId: '1566288589505953842', emoji: '<:AST:1566279711888384040>' },
  { roleId: '1566288786160361583', emoji: '<:BOR:1566279878058446939>' },
  { roleId: '1566288909481017354', emoji: '<:GAL:1566281432261730335>' },
  { roleId: '1566289147348656218', emoji: '<:LILL:1566281471889645698>' },
  { roleId: '1566289297156603924', emoji: '<:LVP:1566281511622287440>' }
];

const DEFAULT_BANNED_WORDS = [
  "exu", "pcd", "mkk", "makako", "macaco", "🐵", "🐒", "🙊", "🙉", "🙈", "🦍", "🦧",
  "porn", "nigger", "nigg", "nger", "lixo", "lx", "gozei", "estrupado", "estrpado",
  "mkkeico", "macacão", "chupar", "pau", "pika", "buceta", "bceta", "foder", "bct",
  "desgraca", "desgraça", "cu", "bbum", "bunda", "bumbum"
];

const DEFAULT_LEVEL_ROLES = [
  { level: 5, roleId: '1576821130449125433' },
  { level: 20, roleId: '1576822058778624181' },
  { level: 50, roleId: '1576822342670098533' },
  { level: 75, roleId: '1576822415433146470' },
  { level: 100, roleId: '1576822561323618525' }
];

const DEFAULT_XP_BOOSTS = [
  { roleId: '1561031946727985172', multiplier: 1.3 },
  { roleId: '1561032090483433482', multiplier: 1.6 },
  { roleId: '1549810805745258526', multiplier: 1.8 },
  { roleId: '1561032205432524851', multiplier: 2.0 }
];

const DEFAULT_SCRIM_ROLES = [
  '1561031946727985172',
  '1561032090483433482',
  '1561032205432524851',
  '1549810805745258526'
];

let db = {
  marketOpen: true,
  marketChannelId: '1546946269413384255', 
  faChannelId: '1527738994505547856', 
  scrimChannelId: '1560793091852472380', 
  lfPingRoleId: '1561032921878634598',
  blacklistChannelId: '1561555340992974858', 
  commandsChannelId: '1551316268790059148', 
  rosterLimit: 20,
  ownerRoleIds: [DEFAULT_CLUB_OWNER_ROLE_ID], 
  assistantRoleId: DEFAULT_ASSISTANT_ROLE_ID,
  bannedWords: DEFAULT_BANNED_WORDS,
  eliminatedChampionsRoles: [],
  teams: DEFAULT_TEAMS,
  verifyMessageId: null,
  levelRoles: DEFAULT_LEVEL_ROLES, 
  xpBoosts: DEFAULT_XP_BOOSTS,   
  scrimAllowedRoles: DEFAULT_SCRIM_ROLES,
  levelStackMode: 'acumular', 
  userLevels: {},
  ticketsData: {}
};

const activeSchedules = [];
const entrosarCooldowns = new Map(); 
const scrimCooldowns = new Map(); 
const lockedTickets = new Set();
const pendingTickets = new Map();
const xpCooldowns = new Map();

function loadDatabase() {
  if (fs.existsSync(DB_PATH)) {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      const parsed = JSON.parse(data);
      
      db = {
        ...db,
        ...parsed,
        marketChannelId: parsed.marketChannelId || db.marketChannelId,
        faChannelId: parsed.faChannelId || db.faChannelId,
        scrimChannelId: parsed.scrimChannelId || db.scrimChannelId,
        lfPingRoleId: parsed.lfPingRoleId || db.lfPingRoleId,
        blacklistChannelId: parsed.blacklistChannelId || db.blacklistChannelId,
        commandsChannelId: parsed.commandsChannelId || db.commandsChannelId,
        rosterLimit: parsed.rosterLimit || db.rosterLimit,
        assistantRoleId: parsed.assistantRoleId || db.assistantRoleId
      };

      if (!Array.isArray(db.ownerRoleIds) || db.ownerRoleIds.length === 0) {
        db.ownerRoleIds = [DEFAULT_CLUB_OWNER_ROLE_ID];
      }
      if (!db.teams || db.teams.length === 0) db.teams = DEFAULT_TEAMS;
      if (!Array.isArray(db.bannedWords) || db.bannedWords.length === 0) {
        db.bannedWords = DEFAULT_BANNED_WORDS;
      }
      if (!Array.isArray(db.eliminatedChampionsRoles)) db.eliminatedChampionsRoles = [];
      if (!Array.isArray(db.levelRoles) || db.levelRoles.length === 0) db.levelRoles = DEFAULT_LEVEL_ROLES;
      if (!Array.isArray(db.xpBoosts) || db.xpBoosts.length === 0) db.xpBoosts = DEFAULT_XP_BOOSTS;
      if (!Array.isArray(db.scrimAllowedRoles) || db.scrimAllowedRoles.length === 0) db.scrimAllowedRoles = DEFAULT_SCRIM_ROLES;
      if (!db.levelStackMode) db.levelStackMode = 'acumular';
      if (!db.userLevels || typeof db.userLevels !== 'object' || Array.isArray(db.userLevels)) {
        db.userLevels = {};
      }
      if (!db.ticketsData || typeof db.ticketsData !== 'object') db.ticketsData = {};

      saveDatabase();
    } catch (e) {
      console.error('[DB] Erro ao ler league_config.json:', e);
      saveDatabase();
    }
  } else {
    saveDatabase();
  }
}

function saveDatabase() {
  try {
    const tempPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(db, null, 2), 'utf-8');
    fs.renameSync(tempPath, DB_PATH);
  } catch (e) {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
    } catch (err) {
      console.error('[DB] Erro ao salvar league_config.json:', err);
    }
  }
}

loadDatabase();

setInterval(() => {
  saveDatabase();
}, 60 * 1000);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.GuildMessageReactions
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction
  ],
  rest: { timeout: 60000, retries: 3 }
});

// ================= FUNÇÕES DE PERMISSÃO =================

function isAnyStaff(member) {
  if (!member) return false;
  if (member.permissions.has(PermissionsBitField.Flags.Administrator)) return true;
  return member.roles.cache.has(STAFF_TEST_ROLE_ID) || member.roles.cache.has(STAFF_ROLE_ID);
}

function isFullStaff(member) {
  if (!member) return false;
  if (member.permissions.has(PermissionsBitField.Flags.Administrator)) return true;
  return member.roles.cache.has(STAFF_ROLE_ID);
}

function isAdmin(member) {
  if (!member) return false;
  return member.permissions.has(PermissionsBitField.Flags.Administrator);
}

function isCoach(member) {
  if (!member) return false;
  if (member.permissions.has(PermissionsBitField.Flags.Administrator)) return true;
  if (member.roles.cache.has(DEFAULT_CLUB_OWNER_ROLE_ID)) return true;
  return db.ownerRoleIds.some(rId => member.roles.cache.has(rId));
}

function canUseScrim(member) {
  if (!member) return false;
  if (isAnyStaff(member)) return true;
  return db.scrimAllowedRoles.some(roleId => member.roles.cache.has(roleId));
}

async function closeTicketAndNotify(channel, guild, reason, closedByTag) {
  const ticketInfo = db.ticketsData[channel.id];
  const openerId = ticketInfo ? ticketInfo.openerId : null;

  if (openerId) {
    const openerUser = await client.users.fetch(openerId).catch(() => null);
    if (openerUser) {
      const serverIcon = guild.iconURL({ dynamic: true, size: 256 }) || TICKET_THUMBNAIL;
      const embedClosedDM = new EmbedBuilder()
        .setColor(0x442604)
        .setAuthor({ name: 'Federação Café - Suporte', iconURL: serverIcon })
        .setTitle('🔒 Seu Ticket foi Fechado')
        .setDescription(
          `Olá <@${openerId}>, o seu ticket (**${channel.name}**) foi encerrado.\n\n` +
          `📌 **Motivo:** ${reason}\n` +
          `👤 **Fechado por:** ${closedByTag}`
        )
        .setThumbnail(serverIcon)
        .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverIcon })
        .setTimestamp();

      await openerUser.send({ embeds: [embedClosedDM] }).catch(() => {});
    }
  }

  delete db.ticketsData[channel.id];
  saveDatabase();
  pendingTickets.delete(channel.id);
  lockedTickets.delete(channel.id);

  await channel.delete(`Ticket fechado: ${reason}`).catch(() => {});
}

client.once('ready', async () => {
  console.log(`[Discord] ✅ Bot online como: ${client.user.tag}`);

  try {
    await client.application.commands.set([]);
    for (const [, guild] of client.guilds.cache) {
      await guild.commands.set([]).catch(() => {});
    }
    console.log('[Discord] 🧹 Todos os comandos de barra (/) antigos foram limpos!');
  } catch (err) {
    console.error('[ERRO LIMPEZA SLASH]:', err);
  }

  setInterval(async () => {
    try {
      for (const [, guild] of client.guilds.cache) {
        const channels = guild.channels.cache.filter(c => c.type === ChannelType.GuildText && c.name.startsWith('ticket-'));
        
        for (const [, channel] of channels) {
          if (lockedTickets.has(channel.id)) continue;

          const messages = await channel.messages.fetch({ limit: 1 }).catch(() => null);
          if (!messages || messages.size === 0) continue;

          const lastMsg = messages.first();
          const now = Date.now();
          const diffHours = (now - lastMsg.createdTimestamp) / (1000 * 60 * 60);

          if (diffHours >= 1) {
            const authorMember = await guild.members.fetch(lastMsg.author.id).catch(() => null);
            if (authorMember && isAnyStaff(authorMember)) {
              await closeTicketAndNotify(
                channel, 
                guild, 
                'Inatividade (1 hora sem resposta após o atendimento da Staff).', 
                'Sistema Automático'
              );
            }
          }
        }
      }
    } catch (e) {
      console.error('[ERRO AUTO-CLOSE TICKETS]:', e);
    }
  }, 5 * 60 * 1000);
});

function getXpNeededForNextLevel(level) {
  return 5 * (level * level) + 50 * level + 100;
}

function getMemberMultiplier(member) {
  if (!db.xpBoosts || db.xpBoosts.length === 0) return 1;
  let maxMult = 1;
  for (const boost of db.xpBoosts) {
    if (member.roles.cache.has(boost.roleId) && boost.multiplier > maxMult) {
      maxMult = boost.multiplier;
    }
  }
  return maxMult;
}

async function syncMemberLevelRoles(member, currentLevel) {
  if (!db.levelRoles || db.levelRoles.length === 0) return null;
  
  const sortedRewards = [...db.levelRoles].sort((a, b) => a.level - b.level);
  const eligibleRewards = sortedRewards.filter(r => currentLevel >= r.level);
  
  if (eligibleRewards.length === 0) return null;

  let highestAddedRole = null;

  if (db.levelStackMode === 'substituir') {
    const highestReward = eligibleRewards[eligibleRewards.length - 1];
    for (const reward of sortedRewards) {
      if (reward.roleId !== highestReward.roleId && member.roles.cache.has(reward.roleId)) {
        await member.roles.remove(reward.roleId).catch((err) => console.error(`[LEVEL ROLE] Erro ao remover cargo ${reward.roleId}:`, err));
      }
    }
    const roleObj = member.guild.roles.cache.get(highestReward.roleId) || await member.guild.roles.fetch(highestReward.roleId).catch(() => null);
    if (roleObj && !member.roles.cache.has(roleObj.id)) {
      await member.roles.add(roleObj.id).catch((err) => console.error(`[LEVEL ROLE] Erro ao adicionar cargo ${roleObj.id}:`, err));
      highestAddedRole = roleObj.id;
    }
  } else {
    for (const reward of eligibleRewards) {
      const roleObj = member.guild.roles.cache.get(reward.roleId) || await member.guild.roles.fetch(reward.roleId).catch(() => null);
      if (roleObj && !member.roles.cache.has(roleObj.id)) {
        await member.roles.add(roleObj.id).catch((err) => console.error(`[LEVEL ROLE] Erro ao adicionar cargo ${roleObj.id}:`, err));
        highestAddedRole = roleObj.id;
      }
    }
  }

  return highestAddedRole;
}

function getUserTeam(member) {
  return db.teams.find(t => member.roles.cache.has(t.roleId));
}

function isChampionsTeam(roleId) {
  const championsList = db.teams.slice(-16);
  return championsList.some(t => t.roleId === roleId);
}

function parseIntervalToMs(intervalStr) {
  const regex = /^(\d+)([mhd])$/i;
  const match = intervalStr.match(regex);
  if (match) {
    const value = parseInt(match[1]);
    const unit = match[2].toLowerCase();
    if (unit === 'm') return value * 60 * 1000;
    if (unit === 'h') return value * 60 * 60 * 1000;
    if (unit === 'd') return value * 24 * 60 * 60 * 1000;
  }
  const num = parseInt(intervalStr);
  if (!isNaN(num)) return num * 60 * 1000;
  return null;
}

client.on('messageReactionAdd', async (reaction, user) => {
  if (user.bot) return;
  if (reaction.partial) {
    try { await reaction.fetch(); } catch (e) { return; }
  }
  
  if (db.verifyMessageId && reaction.message.id === db.verifyMessageId) {
    if (reaction.emoji.name === '🔓' || reaction.emoji.name === '🔒') {
      const guild = reaction.message.guild;
      if (!guild) return;
      const member = await guild.members.fetch(user.id).catch(() => null);
      if (member && !member.roles.cache.has(VERIFIED_ROLE_ID)) {
        await member.roles.add(VERIFIED_ROLE_ID).catch(() => {});
      }
    }
  }
});

client.on('messageReactionRemove', async (reaction, user) => {
  if (user.bot) return;
  if (reaction.partial) {
    try { await reaction.fetch(); } catch (e) { return; }
  }
  
  if (db.verifyMessageId && reaction.message.id === db.verifyMessageId) {
    if (reaction.emoji.name === '🔓' || reaction.emoji.name === '🔒') {
      const guild = reaction.message.guild;
      if (!guild) return;
      const member = await guild.members.fetch(user.id).catch(() => null);
      if (member && member.roles.cache.has(VERIFIED_ROLE_ID)) {
        await member.roles.remove(VERIFIED_ROLE_ID).catch(() => {});
      }
    }
  }
});

client.on('interactionCreate', async (interaction) => {
  // ================= TRATAMENTO DO MENU DE REACTION ROLES =================
  if (interaction.isStringSelectMenu() && interaction.customId === 'reaction_roles_menu') {
    await interaction.deferReply({ ephemeral: true });

    const selectedRoleId = interaction.values[0];
    const member = interaction.member;
    const guild = interaction.guild;

    const role = guild.roles.cache.get(selectedRoleId) || await guild.roles.fetch(selectedRoleId).catch(() => null);

    if (!role) {
      return interaction.editReply({ content: '❌ O cargo selecionado não foi encontrado no servidor.' });
    }

    try {
      if (member.roles.cache.has(selectedRoleId)) {
        await member.roles.remove(selectedRoleId);
        return interaction.editReply({ content: `🗑️ O cargo **${role.name}** foi removido de você com sucesso!` });
      } else {
        await member.roles.add(selectedRoleId);
        return interaction.editReply({ content: `✅ O cargo **${role.name}** foi adicionado a você com sucesso!` });
      }
    } catch (err) {
      console.error('[ERRO REACTION ROLE]:', err);
      return interaction.editReply({ content: '❌ Ocorreu um erro ao alterar seus cargos. Verifique a hierarquia de cargos do bot.' });
    }
  }

  if (!interaction.isButton()) return;

  const customId = interaction.customId;

  if (customId === 'fechar_ticket') {
    const member = interaction.member;
    const ticketInfo = db.ticketsData[interaction.channel.id];
    const isOwnerOfTicket = (ticketInfo && ticketInfo.openerId === member.id) || 
                            interaction.channel.name.includes(member.user.username.toLowerCase().replace(/[^a-z0-9]/g, ''));
    
    if (!isOwnerOfTicket && !isAnyStaff(member)) {
      return interaction.reply({
        content: '❌ Apenas a staff ou quem abriu o ticket pode fechá-lo.',
        ephemeral: true
      });
    }

    await interaction.reply({ content: '🔒 Fechando este ticket e notificando o usuário...', ephemeral: true });
    setTimeout(async () => {
      await closeTicketAndNotify(
        interaction.channel, 
        interaction.guild, 
        'Atendimento finalizado (Fechado pelo botão du ticket).', 
        `<@${member.id}> (${member.user.tag})`
      );
    }, 1500);
    return;
  }

  const ticketTypes = ['duvida', 'denuncia', 'inscrever', 'compra', 'transmissor'];
  if (ticketTypes.includes(customId)) {
    const guild = interaction.guild;
    const member = interaction.member;

    const existingChannel = guild.channels.cache.find(c => c.name === `ticket-${customId}-${member.user.username.toLowerCase().replace(/[^a-z0-9]/g, '')}`);
    if (existingChannel) {
      return interaction.reply({
        content: `⚠️ Você já possui um ticket aberto em ${existingChannel}!`,
        ephemeral: true
      });
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      const ticketChannel = await guild.channels.create({
        name: `ticket-${customId}-${member.user.username}`,
        type: ChannelType.GuildText,
        parent: TICKET_CATEGORY_ID,
        permissionOverwrites: [
          { id: guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
          { id: member.id, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ReadMessageHistory, PermissionsBitField.Flags.AttachFiles] },
          { id: STAFF_TEST_ROLE_ID, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ReadMessageHistory] },
          { id: STAFF_ROLE_ID, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ReadMessageHistory] }
        ]
      });

      pendingTickets.set(ticketChannel.id, { openerId: member.id, type: customId });
      db.ticketsData[ticketChannel.id] = { openerId: member.id, type: customId };
      saveDatabase();

      const embedTicketOpened = new EmbedBuilder()
        .setColor(0xF1C40F)
        .setTitle('Ticket Aberto')
        .setDescription(`<@${member.id}> criou um novo ticket 🤝 **${customId.toUpperCase()}**.`);

      const rowClose = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('fechar_ticket').setLabel('Fechar').setStyle(ButtonStyle.Danger).setEmoji('🔒')
      );

      await ticketChannel.send({
        content: `<@${member.id}> <@&${STAFF_ROLE_ID}> <@&${STAFF_TEST_ROLE_ID}>`,
        embeds: [embedTicketOpened],
        components: [rowClose]
      });

      return interaction.editReply({
        content: `✅ O seu ticket foi criado com sucesso em ${ticketChannel}!`
      });
    } catch (err) {
      console.error('[ERRO CRIAR TICKET]:', err);
      return interaction.editReply({
        content: '❌ Ocorreu um erro ao criar o seu ticket.'
      });
    }
  }
});

client.on('messageCreate', async (message) => {
  if (message.author.bot || !message.guild) return;

  if (pendingTickets.has(message.channel.id)) {
    const ticketData = pendingTickets.get(message.channel.id);
    if (message.author.id === ticketData.openerId) {
      pendingTickets.delete(message.channel.id);

      const footerNote = `\n\n-# Essa resposta é automática e não é modificada por IA.`;
      const userMention = `<@${ticketData.openerId}>`;

      if (ticketData.type === 'duvida') {
        await message.reply(
          `${userMention} 🤔 **Para agilizar o seu atendimento:**\n` +
          `📌 Escreva a sua **dúvida completa** logo abaixo. Não mande apenas "oi" ou "olá"!` +
          footerNote
        );
      } else if (ticketData.type === 'denuncia') {
        await message.reply(
          `${userMention} 🚨 **Para validar a sua denúncia:**\n` +
          `📌 Envie o **ID/menção do acusado** e as **provas (prints ou vídeos)** agora mesmo.` +
          footerNote
        );
      } else if (ticketData.type === 'inscrever') {
        await message.reply(
          `${userMention} Vagas fechadas!, não é possivel ownar, apenas é possível **pagar 5 reais ou 200 robux para Ficar na Fila De Espera pra próxima season ou para o próximo time que tomar Disband!**` +
          footerNote
        );
      } else if (ticketData.type === 'compra') {
        await message.reply(
          `${userMention} 🛒 **Atendimento de Compras:**\n` +
          `📌 Informe **qual produto/pacote deseja adquirir** e a **forma de pagamento** (Robux ou Pix).` +
          footerNote
        );
      } else if (ticketData.type === 'transmissor') {
        await message.reply(
          `${userMention}\n` +
          `☕| Narrador\n` +
          `- Sabe colocar placar na tela?\n` +
          `- Qual sua Plataforma?\n` +
          `- Como você transmite?\n` +
          `- Tem uma equipe?` +
          footerNote
        );
      }
    }
  }

  if (db.bannedWords && db.bannedWords.length > 0 && message.member && !isAnyStaff(message.member)) {
    const contentLower = message.content.toLowerCase();
    const hasBannedWord = db.bannedWords.some(word => contentLower.includes(word.toLowerCase()));
    if (hasBannedWord) {
      await message.delete().catch(() => {});
      return;
    }
  }

  if (!message.content.startsWith('%') && message.member) {
    const now = Date.now();
    const lastXpTime = xpCooldowns.get(message.author.id) || 0;
    
    if (now - lastXpTime >= 60000) {
      xpCooldowns.set(message.author.id, now);
      
      if (!db.userLevels[message.author.id]) {
        db.userLevels[message.author.id] = { xp: 0, level: 0 };
      }

      const userData = db.userLevels[message.author.id];
      const baseXp = Math.floor(Math.random() * 11) + 15; 
      const multiplier = getMemberMultiplier(message.member);
      const earnedXp = Math.round(baseXp * multiplier);

      userData.xp += earnedXp;
      let leveledUp = false;

      while (userData.xp >= getXpNeededForNextLevel(userData.level)) {
        userData.xp -= getXpNeededForNextLevel(userData.level);
        userData.level += 1;
        leveledUp = true;
      }

      saveDatabase();

      if (leveledUp) {
        const isConfiguredLevelReward = db.levelRoles.some(r => r.level === userData.level);
        await syncMemberLevelRoles(message.member, userData.level);

        if (isConfiguredLevelReward) {
          const levelUpMsg = `🎉 Parabéns <@${message.author.id}>! Você atingiu o **Nível ${userData.level}**!\n🏆 Verifique seus cargos para conferir sua nova recompensa!`;
          message.channel.send({
            content: levelUpMsg,
            allowedMentions: { users: [message.author.id], roles: [] }
          }).catch(() => {});
        }
      }
    }
  }

  if (!message.content.startsWith('%')) return;

  const argsCheck = message.content.slice(1).trim().split(/ +/);
  const cmdCheck = argsCheck.shift().toLowerCase();
  const member = message.member;

  // ================= VALIDAÇÃO DO CANAL DE COMANDOS =================
  if (db.commandsChannelId && message.channel.id !== db.commandsChannelId && !isAnyStaff(member)) {
    const targetChannel = message.guild.channels.cache.get(db.commandsChannelId);
    const channelMention = targetChannel ? `${targetChannel}` : 'no canal correto';

    const tempMsg = await message.reply(`⚠️ Você só pode usar comandos em ${channelMention}!`);
    setTimeout(() => {
      message.delete().catch(() => {});
      tempMsg.delete().catch(() => {});
    }, 5000);
    return;
  }
  // =================================================================

  if (cmdCheck === 'lockticket') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode usar este comando.');
    if (!message.channel.name.startsWith('ticket-')) return message.reply('⚠️ Este comando só pode ser usado dentro de um canal de ticket.');
    
    lockedTickets.add(message.channel.id);
    return message.reply('🔒 **Fechamento automático desativado** para este ticket.');
  }

  if (cmdCheck === 'unlockticket') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode usar este comando.');
    if (!message.channel.name.startsWith('ticket-')) return message.reply('⚠️ Este comando só pode ser usado dentro de um canal de ticket.');
    
    lockedTickets.delete(message.channel.id);
    return message.reply('🔓 **Fechamento automático reativado** para este ticket.');
  }

  if (cmdCheck === 'fecharticket') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode usar este comando.');
    if (!message.channel.name.startsWith('ticket-')) {
      return message.reply('⚠️ Este comando só pode ser usado dentro de um canal de ticket.');
    }

    const reason = argsCheck.join(' ') || 'Não especificado pela administração.';
    await message.reply(`🔒 Fechando o ticket em instantes... **Motivo:** ${reason}`);

    setTimeout(async () => {
      await closeTicketAndNotify(
        message.channel,
        message.guild,
        reason,
        `<@${member.id}> (${member.user.tag})`
      );
    }, 1500);
    return;
  }

  if (cmdCheck === 'warn') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode aplicar warns.');
    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply('❌ Mencione o usuário. Ex: `%warn @usuario Motivo`');

    const targetMember = await message.guild.members.fetch(targetUser.id).catch(() => null);
    if (!targetMember) return message.reply('❌ Usuário não encontrado.');

    const reason = argsCheck.slice(1).join(' ') || 'Não especificado';

    const roleWarn1 = '1562209075968745523';
    const roleWarn2 = '1562209264569688215';
    const roleWarn3 = '1562209385822949478';

    const hasWarn1 = targetMember.roles.cache.has(roleWarn1);
    const hasWarn2 = targetMember.roles.cache.has(roleWarn2);
    const hasWarn3 = targetMember.roles.cache.has(roleWarn3);

    if (hasWarn3) return message.reply(`⚠️ O usuário ${targetUser} **já possui Warn 3**.`);

    try {
      if (hasWarn2) {
        await targetMember.roles.remove(roleWarn2);
        await targetMember.roles.add(roleWarn3);
        await targetMember.timeout(7 * 24 * 60 * 60 * 1000, `Warn 3: ${reason}`);
        return message.reply(`✅ ${targetUser} recebeu **Warn 3** e mute de **1 semana**.`);
      } 
      if (hasWarn1) {
        await targetMember.roles.remove(roleWarn1);
        await targetMember.roles.add(roleWarn2);
        await targetMember.timeout(24 * 60 * 60 * 1000, `Warn 2: ${reason}`);
        return message.reply(`✅ ${targetUser} recebeu **Warn 2** e mute de **1 dia**.`);
      } 
      await targetMember.roles.add(roleWarn1);
      await targetMember.timeout(60 * 60 * 1000, `Warn 1: ${reason}`);
      return message.reply(`✅ ${targetUser} recebeu **Warn 1** e mute de **1 hora**.`);
    } catch (err) {
      return message.reply('❌ Erro ao aplicar cargos ou mute (verifique as permissões do bot).');
    }
  }

  if (cmdCheck === 'addpalavra') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode adicionar palavras proibidas.');
    const word = argsCheck.join(' ').toLowerCase().trim();
    if (!word) return message.reply('❌ Digite a palavra ou frase que deseja bloquear. Ex: `%addpalavra discord.gg/`');
    if (db.bannedWords.includes(word)) return message.reply('⚠️ Essa palavra já está na lista de bloqueio.');

    db.bannedWords.push(word);
    saveDatabase();
    return message.reply(`✅ A palavra/termo **\`${word}\`** foi adicionada ao filtro automático!`);
  }

  if (cmdCheck === 'removepalavra') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode remover palavras proibidas.');
    const word = argsCheck.join(' ').toLowerCase().trim();
    if (!word) return message.reply('❌ Digite a palavra que deseja remover do filtro. Ex: `%removepalavra discord.gg/`');
    if (!db.bannedWords.includes(word)) return message.reply('❌ Essa palavra não está na lista.');

    db.bannedWords = db.bannedWords.filter(w => w !== word);
    saveDatabase();
    return message.reply(`🗑️ A palavra/termo **\`${word}\`** foi removida do filtro!`);
  }

  if (cmdCheck === 'listapalavras') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode ver a lista de palavras proibidas.');
    if (db.bannedWords.length === 0) return message.reply('📋 Nenhuma palavra bloqueada no momento.');
    const lista = db.bannedWords.map((w, i) => `${i + 1}. \`${w}\``).join('\n');
    const embed = new EmbedBuilder()
      .setColor(0xFF4500)
      .setTitle('🚫 Palavras Bloqueadas (Auto-Mod)')
      .setDescription(lista);
    return message.reply({ embeds: [embed] });
  }

  if (cmdCheck === 'agendar') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode agendar mensagens.');
    const targetChannel = message.mentions.channels.first();
    if (!targetChannel) return message.reply('❌ Mencione o canal. Ex: `%agendar #geral Olá mundo 0 30m`');

    const cleanArgs = argsCheck.filter(arg => !arg.startsWith('<#'));
    if (cleanArgs.length < 3) {
      return message.reply('❌ Faltam dados! Uso correto: `%agendar #canal Sua Mensagem [TempoParaComeçar] [IntervaloRepetição]`');
    }

    const intervalStr = cleanArgs.pop(); 
    const initialDelayStr = cleanArgs.pop(); 
    const msgContent = cleanArgs.join(' ');

    if (!isAdmin(member) && (msgContent.includes('@everyone') || msgContent.includes('@here') || message.mentions.everyone)) {
      return message.reply('⛔ **Acesso Negado!** Cargos de Staff não têm permissão para agendar mensagens contendo `@everyone` ou `@here`.');
    }

    const initialDelayMs = parseIntervalToMs(initialDelayStr);
    const intervalMs = parseIntervalToMs(intervalStr);

    if (initialDelayMs === null || intervalMs === null) {
      return message.reply('❌ Formato de tempo inválido! Use por exemplo `5m`, `2h` ou `0`.');
    }

    const scheduleId = Math.floor(1000 + Math.random() * 9000); 

    const timerObj = setTimeout(() => {
      targetChannel.send({
        content: msgContent,
        allowedMentions: isAdmin(member) ? undefined : { parse: ['users', 'roles'] }
      }).catch(() => {});

      const intervalObj = setInterval(() => {
        targetChannel.send({
          content: msgContent,
          allowedMentions: isAdmin(member) ? undefined : { parse: ['users', 'roles'] }
        }).catch(() => {});
      }, intervalMs);

      const index = activeSchedules.findIndex(s => s.id === scheduleId);
      if (index !== -1) activeSchedules[index].intervalRef = intervalObj;

    }, initialDelayMs);

    activeSchedules.push({
      id: scheduleId,
      channelId: targetChannel.id,
      content: msgContent,
      timeoutRef: timerObj,
      intervalRef: null
    });

    return message.reply(`✅ Mensagem agendada! **ID: #${scheduleId}**`);
  }

  if (cmdCheck === 'listagendados') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode listar agendamentos.');
    if (activeSchedules.length === 0) return message.reply('📋 Não há mensagens agendadas.');
    const lista = activeSchedules.map(s => `• **ID #${s.id}** -> Canal: <#${s.channelId}>`).join('\n');
    const embed = new EmbedBuilder().setColor(0x0099FF).setTitle('📅 Mensagens Agendadas').setDescription(lista);
    return message.reply({ embeds: [embed] });
  }

  if (cmdCheck === 'desagendar') {
    if (!isAnyStaff(member)) return message.reply('❌ Apenas Staff pode cancelar agendamentos.');
    const idArg = argsCheck[0];
    if (!idArg) return message.reply('❌ Indique o ID. Use `%listagendados`.');
    const cleanId = parseInt(idArg.replace('#', ''));
    const index = activeSchedules.findIndex(s => s.id === cleanId);
    if (index === -1) return message.reply(`❌ Agendamento #${cleanId} não encontrado.`);

    const sched = activeSchedules[index];
    clearTimeout(sched.timeoutRef);
    if (sched.intervalRef) clearInterval(sched.intervalRef);
    activeSchedules.splice(index, 1);

    return message.reply(`🗑️ Agendamento **#${cleanId}** cancelado!`);
  }

  if (cmdCheck === 'entrosar') {
    const targetEntrosarChannel = '1526123188101320837';
    if (message.channel.id !== targetEntrosarChannel) {
      const tempMsg = await message.reply(`⚠️ O comando \`%entrosar\` só pode ser usado no canal <#${targetEntrosarChannel}>!`);
      setTimeout(() => {
        message.delete().catch(() => {});
        tempMsg.delete().catch(() => {});
      }, 5000);
      return;
    }

    const now = Date.now();
    const cooldownTime = 3 * 60 * 60 * 1000;
    if (entrosarCooldowns.has(member.id)) {
      const expirationTime = entrosarCooldowns.get(member.id) + cooldownTime;
      if (now < expirationTime) {
        const timeLeft = Math.ceil((expirationTime - now) / (60 * 1000));
        const hoursLeft = (timeLeft / 60).toFixed(1);
        return message.reply(`⏳ Calma aí! Você precisa esperar mais aprox. **${hoursLeft} horas** para usar o \`%entrosar\` novamente.`);
      }
    }

    entrosarCooldowns.set(member.id, now);

    const chance = Math.random();
    if (chance < 0.5) {
      return message.reply('✅ Permissão para entrosar liberada!');
    } else {
      return message.reply('⛔ Permissão para entrosar negada!');
    }
  }

  // ================= COMANDO DE SCRIM =================
  if (cmdCheck === 'scrim') {
    if (!canUseScrim(member)) {
      return message.reply('❌ Você não possui permissão para usar o comando `%scrim`. Apenas cargos autorizados podem organizar scrims.');
    }

    const now = Date.now();
    const scrimCooldownTime = 2 * 60 * 60 * 1000; 
    
    if (!isAnyStaff(member) && scrimCooldowns.has(member.id)) {
      const expirationTime = scrimCooldowns.get(member.id) + scrimCooldownTime;
      if (now < expirationTime) {
        const timeLeftMs = expirationTime - now;
        const hoursLeft = Math.floor(timeLeftMs / (1000 * 60 * 60));
        const minutesLeft = Math.ceil((timeLeftMs % (1000 * 60 * 60)) / (1000 * 60));
        return message.reply(`⏳ Calma aí! Você precisa esperar mais **${hoursLeft}h ${minutesLeft}m** para organizar outra Scrim.`);
      }
    }

    const scrimDesc = argsCheck.join(' ');
    if (!scrimDesc) return message.reply('❌ Digite a descrição da Scrim. Ex: `%scrim Procura-se line para X1 hoje às 20h`');

    const scrimChannel = message.guild.channels.cache.get(db.scrimChannelId);
    if (!scrimChannel) return message.reply('❌ Canal de Scrimmages não configurado! Use `%setscrimchannel #canal` para configurar.');

    const lfPingRole = db.lfPingRoleId 
      ? message.guild.roles.cache.get(db.lfPingRoleId)
      : message.guild.roles.cache.find(r => r.name.toLowerCase().includes('lf ping'));

    const pingContent = lfPingRole ? `${lfPingRole}` : `<@&1561032921878634598>`;

    const embedScrim = new EmbedBuilder()
      .setColor(0xF1C40F)
      .setTitle('Scrim')
      .setDescription(`<@${message.member.id}>\n\n**Description**\n${scrimDesc}`)
      .setThumbnail(message.author.displayAvatarURL({ dynamic: true, size: 256 }));

    try {
      const sentMsg = await scrimChannel.send({ 
        content: pingContent, 
        embeds: [embedScrim] 
      });
      await sentMsg.react('✅').catch(() => {});
      
      scrimCooldowns.set(member.id, now);

      return message.reply('✅ Anúncio de Scrim enviado com sucesso!');
    } catch (err) {
      return message.reply('❌ Ocorreu um erro ao enviar a mensagem no canal de Scrimmages.');
    }
  }

  if (cmdCheck === 'freeagency' || cmdCheck === 'fa') {
    const marketMsg = argsCheck.join(' ');
    if (!marketMsg) return message.reply('❌ Digite a sua mensagem. Ex: `%freeagency Procuro time de atacante`');

    const faChannel = message.guild.channels.cache.get(db.faChannelId);
    if (!faChannel) return message.reply('❌ Canal de Free Agency não configurado!');

    const embed = new EmbedBuilder()
      .setColor(0xFFD700)
      .setTitle('🏆 Free Agency')
      .setDescription(`<@${message.member.id}>\n${message.author.username}\n(${message.author.id})\n\n${marketMsg}`)
      .setThumbnail(message.author.displayAvatarURL({ dynamic: true, size: 256 }))
      .setTimestamp();

    await faChannel.send({ embeds: [embed] });
    return message.reply('✅ Seu anúncio de Free Agent foi enviado com sucesso!');
  }

  if (cmdCheck === 'rank' || cmdCheck === 'level') {
    const targetUser = message.mentions.users.first() || message.author;
    const targetMember = await message.guild.members.fetch(targetUser.id).catch(() => null);
    const userData = db.userLevels[targetUser.id] || { xp: 0, level: 0 };
    const nextLevelXp = getXpNeededForNextLevel(userData.level);
    const multiplier = targetMember ? getMemberMultiplier(targetMember) : 1;

    const sortedUsers = Object.entries(db.userLevels).sort((a, b) => {
      if (b[1].level !== a[1].level) return b[1].level - a[1].level;
      return b[1].xp - a[1].xp;
    });
    const rankPos = sortedUsers.findIndex(([id]) => id === targetUser.id) + 1;

    const progressBlocks = Math.min(10, Math.floor((userData.xp / nextLevelXp) * 10));
    const progressBar = '🟨'.repeat(progressBlocks) + '⬛'.repeat(10 - progressBlocks);

    const embedRank = new EmbedBuilder()
      .setColor(0xFFE500)
      .setAuthor({ name: `Rank de ${targetUser.username}`, iconURL: targetUser.displayAvatarURL({ dynamic: true }) })
      .setThumbnail(targetUser.displayAvatarURL({ dynamic: true, size: 256 }))
      .addFields(
        { name: '🏆 Nível', value: `**${userData.level}**`, inline: true },
        { name: '📊 Posição', value: rankPos > 0 ? `**#${rankPos}**` : 'N/A', inline: true },
        { name: '⚡ Bônus XP', value: `**${multiplier}x**`, inline: true },
        { name: `✨ Experiência (${userData.xp} / ${nextLevelXp} XP)`, value: progressBar }
      );

    return message.reply({ embeds: [embedRank] });
  }

  if (cmdCheck === 'top' || cmdCheck === 'leaderboard') {
    const sortedUsers = Object.entries(db.userLevels)
      .sort((a, b) => {
        if (b[1].level !== a[1].level) return b[1].level - a[1].level;
        return b[1].xp - a[1].xp;
      })
      .slice(0, 10);

    if (sortedUsers.length === 0) {
      return message.reply('📋 Ainda ninguém pontuou no ranking de níveis.');
    }

    const description = sortedUsers.map(([userId, data], index) => {
      const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `**#${index + 1}**`;
      return `${medal} <@${userId}> — **Nível ${data.level}** (${data.xp} XP)`;
    }).join('\n');

    const embedTop = new EmbedBuilder()
      .setColor(0xFFE500)
      .setTitle('🏆 Top 10 - Ranking de Interação')
      .setDescription(description)
      .setThumbnail(message.guild.iconURL({ dynamic: true }));

    return message.reply({ embeds: [embedTop] });
  }

  const args = message.content.slice(1).trim().split(/ +/);
  const command = args.shift().toLowerCase();
  const guild = message.guild;
  const serverLogoUrl = guild.iconURL({ dynamic: true, size: 256 }) || TICKET_THUMBNAIL;

  const fullStaffCommandsList = [
    'abrirjanela', 'fecharjanela', 'setmarketchannel', 'setfachannel', 'setscrimchannel', 'setlfping', 'setassistantcargo',
    'setblacklistchannel', 'setcommandschannel', 'setrosterlimit', 
    'setownercargos', 'addteam', 'addteams', 'removeteam', 
    'black', 'unblack', 
    'eliminado', 'deseliminar', 'tutorial', 'ticket', 'verificar', 'reactionrole',
    'setlevelcargo', 'removelevelcargo', 'listalevels', 'modolevel', 'setxpboost', 'removexpboost', 'setlevel', 'setxp', 'importarlevels', 'resetarxp', 'resetlevels',
    'addscrimrole', 'removescrimrole', 'listascrimroles'
  ];

  if (fullStaffCommandsList.includes(command)) {
    if (!isFullStaff(member)) {
      return message.reply('❌ Apenas a **Staff Oficial** pode usar este comando.');
    }

    // ================= NOVO COMANDO: REACTION ROLE (MENU SUSPENSO) =================
    if (command === 'reactionrole') {
      await message.delete().catch(() => {});

      const serverIcon = guild.iconURL({ dynamic: true, size: 256 }) || TICKET_THUMBNAIL;

      const embedRR = new EmbedBuilder()
        .setColor(0x442604)
        .setAuthor({ name: 'Professional Classic Soccer [PCS]', iconURL: serverIcon })
        .setTitle('Reaction Roles')
        .setDescription(
          `🇧🇷 Pegue cargo de pings aqui, como scrim ping, match ping, friendly ping, etc.\n\n` +
          `🇬🇧 Get Ping roles here, such as Scrim ping, Match ping, friendly ping, etc.`
        )
        .setThumbnail(serverIcon)
        .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverIcon })
        .setTimestamp();

      const selectMenu = new StringSelectMenuBuilder()
        .setCustomId('reaction_roles_menu')
        .setPlaceholder('Make a selection')
        .addOptions([
          {
            label: 'Scrim Ping',
            description: 'Seja notificado quando algum membro estiver organizando um Jogo!',
            value: '1561032921878634598',
            emoji: '⚔️'
          },
          {
            label: 'Miscellaneous Ping',
            description: 'Seja notificado quando houver algum Evento/Brincadeiras da Liga!',
            value: '1561045617453572297',
            emoji: '🎱'
          },
          {
            label: 'News Ping',
            description: 'Seja notificado quando sair uma Notícia!',
            value: '1561880628239007824',
            emoji: '📰'
          },
          {
            label: 'Match Ping',
            description: 'Seja notificado quando sair o Link e Nick de alguma partida da Liga!',
            value: '1577450721648058550',
            emoji: '🎯'
          },
          {
            label: 'Results Ping',
            description: 'Seja notificado quando sair o Resultado de alguma partida!',
            value: '1577436671731957760',
            emoji: '✅'
          },
          {
            label: 'Scouting Ping',
            description: 'Seja notificado quando houver alguma Peneira para um time oficial!',
            value: '1565408531262345386',
            emoji: '🎣'
          },
          {
            label: 'Stream Ping',
            description: 'Seja notificado quando houver alguma transmissão de alguma partida!',
            value: '1561880748095705209',
            emoji: '📺'
          }
        ]);

      const row = new ActionRowBuilder().addComponents(selectMenu);

      return message.channel.send({ embeds: [embedRR], components: [row] });
    }
    // ==============================================================================

    if (command === 'addscrimrole') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo que deseja autorizar. Ex: `%addscrimrole @Cargo`');

      if (db.scrimAllowedRoles.includes(role.id)) {
        return message.reply('⚠️ Este cargo já está autorizado a organizar scrims.');
      }

      db.scrimAllowedRoles.push(role.id);
      saveDatabase();
      return message.reply(`✅ O cargo ${role} foi adicionado à lista de cargos autorizados para usar o comando \`%scrim\`!`);
    }

    if (command === 'removescrimrole') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo que deseja remover. Ex: `%removescrimrole @Cargo`');

      const index = db.scrimAllowedRoles.indexOf(role.id);
      if (index === -1) {
        return message.reply('❌ Este cargo não está na lista de cargos autorizados para scrims.');
      }

      db.scrimAllowedRoles.splice(index, 1);
      saveDatabase();
      return message.reply(`🗑️ O cargo ${role} foi removido da lista de permissões do comando \`%scrim\`!`);
    }

    if (command === 'listascrimroles') {
      if (db.scrimAllowedRoles.length === 0) {
        return message.reply('📋 Nenhum cargo configurado para usar o comando `%scrim`.');
      }

      const rolesList = db.scrimAllowedRoles.map(rId => `• <@&${rId}>`).join('\n');
      const embedScrimRoles = new EmbedBuilder()
        .setColor(0xF1C40F)
        .setTitle('🛡️ Cargos Autorizados para Organizar Scrims')
        .setDescription(rolesList);

      return message.reply({ embeds: [embedScrimRoles] });
    }

    if (command === 'importarlevels') {
      const rawText = args.join(' ');
      if (!rawText) {
        return message.reply('❌ Uso correto: `%importarlevels @user1 <nível> <xp> | @user2 <nível> <xp>`');
      }

      const entries = rawText.split('|');
      let count = 0;

      for (const entry of entries) {
        const parts = entry.trim().split(/ +/);
        if (parts.length < 2) continue;

        const idMatch = parts[0].match(/\d{17,20}/);
        const lvl = parseInt(parts[1]);
        const xpVal = parts[2] ? parseInt(parts[2]) : 0;

        if (idMatch && !isNaN(lvl) && lvl >= 0) {
          const uId = idMatch[0];
          db.userLevels[uId] = { level: lvl, xp: isNaN(xpVal) ? 0 : xpVal };
          const targetMem = await guild.members.fetch(uId).catch(() => null);
          if (targetMem) {
            await syncMemberLevelRoles(targetMem, lvl);
          }
          count++;
        }
      }

      if (count === 0) return message.reply('❌ Nenhum dado válido encontrado para importar.');
      saveDatabase();
      return message.reply(`✅ **${count}** usuário(s) tiveram seus níveis e XP importados/salvos com sucesso!`);
    }

    if (command === 'resetarxp' || command === 'resetlevels') {
      const confirmArg = args[0];
      if (confirmArg !== 'confirmar') {
        return message.reply('⚠️ **Atenção!** Isso vai apagar o XP e o Nível de **todos** os usuários do servidor!\nPara confirmar, digite: `%resetarxp confirmar`');
      }

      db.userLevels = {};
      saveDatabase();
      return message.reply('🔄 **Reset Concluído!** O XP e os níveis de todos os membros do servidor foram zerados com sucesso.');
    }

    if (command === 'setlevelcargo') {
      const levelNum = parseInt(args[0]);
      const role = message.mentions.roles.first();
      if (isNaN(levelNum) || levelNum < 1 || !role) {
        return message.reply('❌ Uso correto: `%setlevelcargo <nível> @Cargo` (Ex: `%setlevelcargo 5 @MembroAtivo`)');
      }

      db.levelRoles = db.levelRoles.filter(r => r.level !== levelNum);
      db.levelRoles.push({ level: levelNum, roleId: role.id });
      db.levelRoles.sort((a, b) => a.level - b.level);
      saveDatabase();

      return message.reply(`✅ Cargo ${role} configurado para o **Nível ${levelNum}**!`);
    }

    if (command === 'removelevelcargo') {
      const levelNum = parseInt(args[0]);
      if (isNaN(levelNum)) return message.reply('❌ Informe o número do nível. Ex: `%removelevelcargo 5`');

      const beforeLen = db.levelRoles.length;
      db.levelRoles = db.levelRoles.filter(r => r.level !== levelNum);
      if (db.levelRoles.length === beforeLen) return message.reply('❌ Não há nenhum cargo configurado para esse nível.');

      saveDatabase();
      return message.reply(`🗑️ Recompensa do **Nível ${levelNum}** removida!`);
    }

    if (command === 'modolevel') {
      const mode = (args[0] || '').toLowerCase();
      if (mode !== 'acumular' && mode !== 'substituir') {
        return message.reply('❌ Escolha entre `acumular` (mantém todos os cargos de nível) ou `substituir` (troca o cargo antigo pelo novo). Ex: `%modolevel substituir`');
      }
      db.levelStackMode = mode;
      saveDatabase();
      return message.reply(`✅ Modo de entrega de cargos atualizado para: **${mode.toUpperCase()}**.`);
    }

    if (command === 'setxpboost') {
      const role = message.mentions.roles.first();
      const multStr = args.find(a => !a.startsWith('<@'));
      const mult = parseFloat(multStr);

      if (!role || isNaN(mult) || mult <= 0) {
        return message.reply('❌ Uso correto: `%setxpboost @Cargo <multiplicador>` (Ex: `%setxpboost @Booster 1.5` ou `%setxpboost @VIP 2`)');
      }

      db.xpBoosts = db.xpBoosts.filter(b => b.roleId !== role.id);
      db.xpBoosts.push({ roleId: role.id, multiplier: mult });
      saveDatabase();

      return message.reply(`⚡ Multiplicador de **${mult}x XP** ativado para quem tiver o cargo ${role}!`);
    }

    if (command === 'removexpboost') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo. Ex: `%removexpboost @Booster`');

      db.xpBoosts = db.xpBoosts.filter(b => b.roleId !== role.id);
      saveDatabase();
      return message.reply(`🗑️ Multiplicador de XP removido do cargo ${role}.`);
    }

    if (command === 'listalevels') {
      const rolesList = db.levelRoles.length > 0
        ? [...db.levelRoles].sort((a, b) => a.level - b.level).map(r => `• **Nível ${r.level}** ➔ <@&${r.roleId}>`).join('\n')
        : '*Nenhum cargo por nível configurado.*';

      const boostsList = db.xpBoosts.length > 0
        ? db.xpBoosts.map(b => `• <@&${b.roleId}> ➔ **${b.multiplier}x XP**`).join('\n')
        : '*Nenhum multiplicador configurado.*';

      const embedLevels = new EmbedBuilder()
        .setColor(0xFFE500)
        .setTitle('⚙️ Configuração do Sistema de Níveis')
        .addFields(
          { name: `🏆 Cargos por Nível (Modo: ${db.levelStackMode.toUpperCase()})`, value: rolesList },
          { name: '⚡ Multiplicadores de XP', value: boostsList }
        );

      return message.reply({ embeds: [embedLevels] });
    }

    if (command === 'setlevel') {
      const targetUser = message.mentions.users.first();
      const newLevel = parseInt(args.find(a => !a.startsWith('<@')));
      if (!targetUser || isNaN(newLevel) || newLevel < 0) {
        return message.reply('❌ Uso correto: `%setlevel @usuario <nível>`');
      }

      const currentXp = db.userLevels[targetUser.id] ? db.userLevels[targetUser.id].xp : 0;
      db.userLevels[targetUser.id] = { xp: currentXp, level: newLevel };
      saveDatabase();

      const targetMember = await guild.members.fetch(targetUser.id).catch(() => null);
      if (targetMember) {
        await syncMemberLevelRoles(targetMember, newLevel);
      }

      return message.reply(`✅ Nível de <@${targetUser.id}> definido para **${newLevel}** e cargos sincronizados!`);
    }

    if (command === 'setxp') {
      const targetUser = message.mentions.users.first();
      const newXp = parseInt(args.find(a => !a.startsWith('<@')));
      if (!targetUser || isNaN(newXp) || newXp < 0) {
        return message.reply('❌ Uso correto: `%setxp @usuario <quantidade_xp>`');
      }

      if (!db.userLevels[targetUser.id]) db.userLevels[targetUser.id] = { xp: 0, level: 0 };
      db.userLevels[targetUser.id].xp = newXp;
      saveDatabase();

      return message.reply(`✅ XP de <@${targetUser.id}> ajustado para **${newXp} XP** (Nível ${db.userLevels[targetUser.id].level}).`);
    }

    if (command === 'verificar') {
      const embedVerify = new EmbedBuilder()
        .setColor(0xFFE500)
        .setDescription('**Verificação 🔓**\n\nClique no emoji de Cadeado 🔓 abaixo da mensagem para se verificar.');

      await message.delete().catch(() => {});
      const sentMsg = await message.channel.send({ embeds: [embedVerify] });
      await sentMsg.react('🔒').catch(() => {});
      
      db.verifyMessageId = sentMsg.id;
      saveDatabase();
      return;
    }

    if (command === 'ticket') {
      const embedTicketPanel = new EmbedBuilder()
        .setColor(0x442604)
        .setAuthor({ name: 'Federação Café ☕ 🍵', iconURL: serverLogoUrl })
        .setTitle('Informações do Ticket')
        .setDescription(
          `• Não abra ticket por brincadeiras, isso resultará em uma punição.\n` +
          `• Apenas abra tickets de inscrição se as vagas estiverem abertas.\n` +
          `• Leia a mensagem quando abrir ticket.\n\n` +
          `Prezando por uma comunidade melhor. ☕ 🍵`
        )
        .setThumbnail(serverLogoUrl)
        .setTimestamp();

      const row1 = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('duvida').setLabel('DÚVIDA').setStyle(ButtonStyle.Primary).setEmoji('🤔'),
        new ButtonBuilder().setCustomId('denuncia').setLabel('DENÚNCIA').setStyle(ButtonStyle.Danger).setEmoji('💸'),
        new ButtonBuilder().setCustomId('inscrever').setLabel('SE INSCREVER').setStyle(ButtonStyle.Secondary).setEmoji('✔️')
      );

      const row2 = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('compra').setLabel('COMPRA').setStyle(ButtonStyle.Secondary).setEmoji('🛒'),
        new ButtonBuilder().setCustomId('transmissor').setLabel('SER TRANSMISSOR').setStyle(ButtonStyle.Primary).setEmoji('🎧')
      );

      await message.delete().catch(() => {});
      return message.channel.send({ embeds: [embedTicketPanel], components: [row1, row2] });
    }

    if (command === 'eliminado') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo do time da Champions. Ex: `%eliminado @Manchester United`');
      if (!isChampionsTeam(role.id)) return message.reply('⚠️ Este time não pertence à Champions League (ou o cargo está incorreto).');
      
      if (!db.eliminatedChampionsRoles.includes(role.id)) {
        db.eliminatedChampionsRoles.push(role.id);
        saveDatabase();
      }

      await guild.members.fetch();
      let aplicados = 0;
      for (const [, teamMember] of role.members) {
        if (!teamMember.roles.cache.has(CUP_TIED_ROLE_ID)) {
          await teamMember.roles.add(CUP_TIED_ROLE_ID).catch(() => {});
          aplicados++;
        }
      }

      return message.reply(`✅ O time ${role} foi marcado como **ELIMINADO** e o cargo <@&${CUP_TIED_ROLE_ID}> foi aplicado em **${aplicados}** jogador(es)!`);
    }

    if (command === 'deseliminar') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo do time. Ex: `%deseliminar @Manchester United`');
      if (!db.eliminatedChampionsRoles.includes(role.id)) return message.reply('❌ Este time não está na lista de eliminados.');

      db.eliminatedChampionsRoles = db.eliminatedChampionsRoles.filter(rId => rId !== role.id);
      saveDatabase();

      await guild.members.fetch();
      for (const [, teamMember] of role.members) {
        if (teamMember.roles.cache.has(CUP_TIED_ROLE_ID)) {
          await teamMember.roles.remove(CUP_TIED_ROLE_ID).catch(() => {});
        }
      }

      return message.reply(`✅ O time ${role} foi removido da lista de eliminados e o cargo Cup-Tied dos seus jogadores atuais foi removido.`);
    }

    if (command === 'tutorial') {
      const embedTutorial = new EmbedBuilder()
        .setColor(0x00AE86)
        .setTitle('📚 Tutorial Completo - Bot')
        .setDescription('Aqui está a lista de todos os comandos e funções do bot organizadas por nível de permissão:')
        .addFields(
          { name: '🔰 Staff em Teste & Staff Oficial', value: '• `%warn @usuario <motivo>`\n• `%addpalavra` / `%removepalavra` / `%listapalavras`\n• `%agendar` / `%listagendados` / `%desagendar` *(sem everyone/here)*\n• `%fecharticket <motivo>` / `%lockticket` / `%unlockticket`' },
          { name: '⚙️ Exclusivo Staff Oficial (Configurações & Punições)', value: '• `%black @usuario <motivo> <tempo> <robux> <pix>`\n• `%unblack @usuario C <motivo>`\n• `%eliminado @Time` / `%deseliminar @Time`\n• `%reactionrole`\n• `%addscrimrole @Cargo` / `%removescrimrole @Cargo` / `%listascrimroles`\n• `%setcommandschannel` / `%setmarketchannel` / `%setfachannel` / `%setscrimchannel` / `%setlfping` / `%setblacklistchannel`\n• `%setownercargos` / `%setassistantcargo` / `%setrosterlimit`\n• `%abrirjanela` / `%fecharjanela` / `%ticket` / `%verificar`\n• `%teams` / `%roster` / `%addteam` / `%addteams` / `%removeteam`' },
          { name: '🏆 Sistema de Levels e Multiplicadores', value: '• `%rank` / `%top` (Comunidade)\n• `%setlevelcargo <nível> @Cargo` / `%removelevelcargo <nível>`\n• `%setxpboost @Cargo <mult>` / `%removexpboost @Cargo`\n• `%modolevel <acumular|substituir>` / `%listalevels`\n• `%setlevel @user <nível>` / `%setxp @user <xp>`\n• `%importarlevels @user1 <nível> <xp> | @user2 <nível> <xp>`\n• `%resetarxp confirmar`' },
          { name: '👔 Club Owners & Comunidade', value: '• `%setassistent @jogador` / `%removeassistent @jogador`\n• `%sign` / `%release` / `%demand` / `%freeagency`\n• `%scrim <descrição>` *(com cooldown de 2 horas)*\n• `%entrosar`' }
        )
        .setFooter({ text: 'Todos os direitos reservados.' });

      return message.reply({ embeds: [embedTutorial] });
    }

    if (command === 'setcommandschannel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('❌ Mencione um canal válido.');
      db.commandsChannelId = channel.id;
      saveDatabase();
      return message.reply(`✅ Canal principal para comandos definido para: ${channel}`);
    }

    if (command === 'abrirjanela') {
      db.marketOpen = true;
      saveDatabase();
      return message.reply('🔓 **Janela de transferências ABERTA!**');
    }

    if (command === 'fecharjanela') {
      db.marketOpen = false;
      saveDatabase();
      return message.reply('🔒 **Janela de transferências FECHADA!**');
    }

    if (command === 'setmarketchannel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('❌ Mencione um canal válido.');
      db.marketChannelId = channel.id;
      saveDatabase();
      return message.reply(`✅ Canal de transferências definido para: ${channel}`);
    }

    if (command === 'setfachannel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('❌ Mencione um canal válido.');
      db.faChannelId = channel.id;
      saveDatabase();
      return message.reply(`✅ Canal de Free Agency definido para: ${channel}`);
    }

    if (command === 'setscrimchannel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('❌ Mencione um canal válido.');
      db.scrimChannelId = channel.id;
      saveDatabase();
      return message.reply(`✅ Canal de Scrimmages definido para: ${channel}`);
    }

    if (command === 'setlfping') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo de LF Ping. Ex: `%setlfping @LF Ping`');
      db.lfPingRoleId = role.id;
      saveDatabase();
      return message.reply(`✅ Cargo de LF Ping definido para: ${role}`);
    }

    if (command === 'setassistantcargo') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo de Assistant Owner. Ex: `%setassistantcargo @Assistant Owner`');
      db.assistantRoleId = role.id;
      saveDatabase();
      return message.reply(`✅ Cargo de Assistant Owner definido para: ${role}`);
    }

    if (command === 'setblacklistchannel') {
      const channel = message.mentions.channels.first();
      if (!channel) return message.reply('❌ Mencione um canal válido.');
      db.blacklistChannelId = channel.id;
      saveDatabase();
      return message.reply(`✅ Canal de Blacklists definido para: ${channel}`);
    }

    if (command === 'black') {
      let targetUser = message.mentions.users.first();
      if (!targetUser && args[0]) {
        const cleanId = args[0].replace(/[<@!>]/g, '');
        targetUser = await client.users.fetch(cleanId).catch(() => null);
      }

      if (!targetUser) {
        return message.reply('❌ Mencione o jogador corretamente. Ex: `%black @usuario Motivo Tempo Robux Pix`');
      }

      const nonMentionArgs = args.filter(a => !a.includes(targetUser.id) && !a.startsWith('<@'));
      if (nonMentionArgs.length < 3) {
        return message.reply('❌ Formato incorreto! Uso: `%black @docara Motivo... Tempo Robux Pix`');
      }

      const pixVal = nonMentionArgs.pop();
      const robuxVal = nonMentionArgs.pop();
      
      let remainingText = nonMentionArgs.join(' ');
      let tempoVal = '';
      let motivoVal = '';

      const tempoMatch = remainingText.match(/(até\s+.*|gw\d+|permanente|\d+\s*dias?)/i);

      if (tempoMatch) {
        tempoVal = tempoMatch[0];
        motivoVal = remainingText.replace(tempoMatch[0], '').trim();
      } else {
        const lastSpace = remainingText.lastIndexOf(' ');
        if (lastSpace !== -1) {
          motivoVal = remainingText.substring(0, lastSpace).trim();
          tempoVal = remainingText.substring(lastSpace + 1).trim();
        } else {
          motivoVal = remainingText;
          tempoVal = 'Not specified';
        }
      }

      if (!motivoVal) motivoVal = 'Não especificado';

      const blacklistChannel = guild.channels.cache.get(db.blacklistChannelId);
      if (!blacklistChannel) return message.reply('❌ Canal de Blacklist não configurado!');

      const robuxEmoji = '<:robux:1553191661545193603>';
      const pixEmoji = '<:pix:1560853388034445485>';

      const baseDescription = 
        `**Nick:** ${targetUser}\n` +
        `**Motivo:** ${motivoVal}\n` +
        `**Tempo:** ${tempoVal}\n` +
        `**Bail:** ${robuxVal} ${robuxEmoji} ${pixVal} ${pixEmoji}`;

      const embed = new EmbedBuilder()
        .setColor(0x2B2D31)
        .setDescription(baseDescription)
        .setThumbnail(serverLogoUrl)
        .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverLogoUrl });

      const embedDM = new EmbedBuilder()
        .setColor(0x2B2D31)
        .setTitle('⛔ Você foi Blacklistado')
        .setDescription(
          `${baseDescription}\n\n` +
          `🔗 **Entre no servidor de Ban Appeals para justificar/pagar seu banimento:**\nhttps://discord.gg/pfPKPPaUuN`
        )
        .setThumbnail(serverLogoUrl)
        .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverLogoUrl });

      const attachment = message.attachments.first();
      if (attachment && attachment.contentType && attachment.contentType.startsWith('image/')) {
        embed.setImage(attachment.url);
        embedDM.setImage(attachment.url);
      }

      await targetUser.send({ embeds: [embedDM] }).catch(() => {});

      const banContent = `Banimento registrado por: <@${member.id}>`;
      await blacklistChannel.send({ content: banContent, embeds: [embed] });

      try {
        await guild.members.ban(targetUser.id, { 
          deleteMessageSeconds: 3600, 
          reason: `Blacklist: ${motivoVal} | Aplicado por: ${message.author.tag}` 
        });
        return message.reply(`✅ Registrado em ${blacklistChannel}, DM enviada e **${targetUser.tag} foi banido**!`);
      } catch (err) {
        return message.reply(`✅ Registrado em ${blacklistChannel}, mas ⚠️ **não foi possível banir o usuário**.`);
      }
    }

    if (command === 'unblack') {
      let targetUser = message.mentions.users.first();
      if (!targetUser && args[0]) {
        const cleanId = args[0].replace(/[<@!>]/g, '');
        targetUser = await client.users.fetch(cleanId).catch(() => null);
      }

      if (!targetUser) return message.reply('❌ Mencione o jogador. Ex: `%unblack @docarabanido C Pagou`');

      const nonMentionArgs = args.filter(a => !a.includes(targetUser.id) && !a.startsWith('<@'));
      if (nonMentionArgs.length < 2) return message.reply('❌ Formato incorreto!');

      const statusLetter = nonMentionArgs.shift().toUpperCase();
      const statusText = nonMentionArgs.join(' ');

      const blacklistChannel = guild.channels.cache.get(db.blacklistChannelId);
      if (!blacklistChannel) return message.reply('❌ Canal de Blacklist não configurado!');

      let emojiStatus = statusLetter === 'C' ? '✅' : '❌';
      let estadoFinal = statusLetter === 'C' && statusText.toLowerCase() === 'pagou' ? 'Retirada.' : statusText;

      const embed = new EmbedBuilder()
        .setColor(0x2B2D31)
        .setTitle('☕ | Ban Appeal')
        .setDescription(
          `**Usuário:** ${targetUser.username}\n` +
          `**Estado:** ${emojiStatus} ${estadoFinal}`
        )
        .setThumbnail(serverLogoUrl)
        .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverLogoUrl });

      const appealContent = `Apelação registrada por: <@${member.id}>`;
      await blacklistChannel.send({ content: appealContent, embeds: [embed] });

      if (statusLetter === 'C') {
        try {
          await guild.members.unban(targetUser.id, `Ban Appeal Aprovada`);
          return message.reply(`✅ Apelação registrada e **${targetUser.tag} desbanido**!`);
        } catch (err) {
          return message.reply(`✅ Apelação registrada, mas não foi possível desbanir.`);
        }
      } else {
        return message.reply(`✅ Apelação registrada (Negada)!`);
      }
    }

    if (command === 'setrosterlimit') {
      const limit = parseInt(args[0]);
      if (isNaN(limit)) return message.reply('❌ Digite um número válido.');
      db.rosterLimit = limit;
      saveDatabase();
      return message.reply(`✅ Limite de elenco definido para **${limit}**.`);
    }

    if (command === 'setownercargos') {
      const roles = message.mentions.roles.map(r => r.id);
      if (roles.length === 0) return message.reply('❌ Mencione pelo menos um cargo.');
      db.ownerRoleIds = roles;
      saveDatabase();
      return message.reply('✅ Cargos de gestão configurados!');
    }

    if (command === 'addteam') {
      const role = message.mentions.roles.first();
      const emoji = args[1];
      if (!role || !emoji) return message.reply('❌ Uso correto: `addteam @Cargo :emoji:`');
      db.teams = db.teams.filter(t => t.roleId !== role.id);
      db.teams.push({ roleId: role.id, emoji });
      saveDatabase();
      return message.reply(`✅ Time ${role} adicionado!`);
    }

    if (command === 'addteams') {
      const lines = message.content.split('\n');
      let adicionados = 0;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith('%addteams')) continue;
        const roleMentionMatch = line.match(/<@&(\d+)>/);
        const customEmojiMatch = line.match(/<a?:\w+:\d+>/);
        const parts = line.split(/ +/);
        const standardEmoji = parts.find(p => (p.includes(':') && !p.startsWith('<@&')) || /\p{Extended_Pictographic}/u.test(p));
        const emoji = customEmojiMatch ? customEmojiMatch[0] : standardEmoji;
        if (roleMentionMatch && emoji) {
          const roleId = roleMentionMatch[1];
          db.teams = db.teams.filter(t => t.roleId !== roleId);
          db.teams.push({ roleId, emoji });
          adicionados++;
        }
      }
      if (adicionados === 0) return message.reply('❌ Nenhum time válido encontrado.');
      saveDatabase();
      return message.reply(`✅ **${adicionados}** time(s) cadastrado(s)!`);
    }

    if (command === 'removeteam') {
      const role = message.mentions.roles.first();
      if (!role) return message.reply('❌ Mencione o cargo do time.');
      db.teams = db.teams.filter(t => t.roleId !== role.id);
      saveDatabase();
      return message.reply(`🗑️ Time ${role} removido.`);
    }
  }

  if (command === 'setassistent') {
    if (!isCoach(member)) return message.reply('❌ Apenas Coaches/Owners podem usar este comando.');
    
    const coachTeam = getUserTeam(member);
    if (!coachTeam) return message.reply('❌ Você não pertence a nenhum time para poder nomear um assistente.');

    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply('❌ Mencione o jogador que deseja definir como assistente. Ex: `%setassistent @amigo`');
    
    const targetMember = await guild.members.fetch(targetUser.id).catch(() => null);
    if (!targetMember || targetUser.bot) return message.reply('❌ Jogador inválido.');

    const targetTeam = getUserTeam(targetMember);
    if (!targetTeam || targetTeam.roleId !== coachTeam.roleId) {
      return message.reply('❌ O jogador mencionado precisa de pertencer ao **mesmo time** que você para receber o cargo de assistente!');
    }

    try {
      const assistRole = db.assistantRoleId || DEFAULT_ASSISTANT_ROLE_ID;
      await targetMember.roles.add(assistRole);
      return message.reply(`✅ <@${targetUser.id}> foi definido como o assistente oficial do seu time!`);
    } catch (err) {
      return message.reply('❌ Erro ao adicionar o cargo. Verifique se o cargo do bot está acima do cargo de assistente na hierarquia do Discord.');
    }
  }

  if (command === 'removeassistent') {
    if (!isCoach(member)) return message.reply('❌ Apenas Coaches/Owners podem usar este comando.');
    
    const coachTeam = getUserTeam(member);
    if (!coachTeam) return message.reply('❌ Você não pertence a nenhum time.');

    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply('❌ Mencione o assistente que deseja remover. Ex: `%removeassistent @amigo`');
    
    const targetMember = await guild.members.fetch(targetUser.id).catch(() => null);
    if (!targetMember) return message.reply('❌ Jogador não encontrado.');

    const targetTeam = getUserTeam(targetMember);
    if (!targetTeam || targetTeam.roleId !== coachTeam.roleId) {
      return message.reply('❌ Este jogador não pertence ao seu time.');
    }

    try {
      const assistRole = db.assistantRoleId || DEFAULT_ASSISTANT_ROLE_ID;
      await targetMember.roles.remove(assistRole);
      return message.reply(`🗑️ O cargo de assistente foi removido de <@${targetUser.id}>.`);
    } catch (err) {
      return message.reply('❌ Erro ao remover o cargo.');
    }
  }

  if (['sign', 'release', 'demand'].includes(command) && !db.marketOpen) {
    return message.reply('🔒 **Mercado Fechado!**');
  }

  if (command === 'sign') {
    if (!isCoach(member)) return message.reply('❌ Apenas Coaches/Owners podem fazer ofertas.');
    const coachTeam = getUserTeam(member);
    if (!coachTeam) return message.reply('❌ Você não pertence a nenhum time.');
    
    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply('❌ Mencione o jogador. Uso correto: `%sign @jogador [posição] [status] [informações adicionais opcional]`');
    
    const targetMember = await guild.members.fetch(targetUser.id).catch(() => null);
    if (!targetMember || targetUser.bot) return message.reply('❌ Jogador inválido.');
    if (getUserTeam(targetMember)) return message.reply(`⚠️ O jogador já pertence a uma equipe!`);

    if (isChampionsTeam(coachTeam.roleId) && targetMember.roles.cache.has(CUP_TIED_ROLE_ID)) {
      return message.reply(`⛔ **Transferência Bloqueada (Cup-Tied)!** Este jogador possui o cargo <@&${CUP_TIED_ROLE_ID}> e não pode ser contratado por uma equipe da Champions League.`);
    }

    const teamRole = guild.roles.cache.get(coachTeam.roleId);
    if (teamRole && teamRole.members.size >= db.rosterLimit) return message.reply(`🔋 **Elenco Cheio!**`);

    const extraArgs = args.slice(1);
    if (extraArgs.length < 2) {
      return message.reply('❌ Faltam dados obrigatórios! Uso correto: `%sign @jogador <posição> <status> [informações adicionais]`');
    }

    const posicoes = extraArgs[0];
    const statusCara = extraArgs[1];
    const informacoesAdicionais = extraArgs.slice(2).join(' ') || 'Nenhuma informação adicional';

    const teamName = teamRole ? teamRole.name : 'NomeDoTime';
    const bannerUrl = 'https://i.ibb.co/0pRJcfsP/Superliga-Caf-MPS-94.png';
    const teamThumbnail = (teamRole && typeof teamRole.iconURL === 'function' && teamRole.iconURL()) ? teamRole.iconURL({ dynamic: true, size: 256 }) : serverLogoUrl;

    const proposalId = Date.now().toString();

    const embedContract = new EmbedBuilder()
      .setColor(0x442604)
      .setAuthor({ name: 'Professional Classic Soccer', iconURL: serverLogoUrl })
      .setDescription(
        `Proposta de Contrato\n\n` +
        `📋 **Contrato:**\n` +
        `ENVIADO POR: <@${member.id}>\n\n` +
        `👥 **Time:**\n` +
        `${teamName}\n\n` +
        `⚽ **Posições:**\n` +
        `${posicoes}\n\n` +
        `🎯 **Status:**\n` +
        `${statusCara}\n\n` +
        `📄 **Informações Adicionais:**\n` +
        `${informacoesAdicionais}`
      )
      .setImage(bannerUrl)
      .setThumbnail(teamThumbnail)
      .setFooter({ text: `Prezando Por Uma Comunidade Melhor. | ID: ${proposalId}`, iconURL: serverLogoUrl })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId(`accept_${proposalId}`).setLabel('Aceitar').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId(`decline_${proposalId}`).setLabel('Recusar').setStyle(ButtonStyle.Danger)
    );

    try {
      const dmMsg = await targetUser.send({
        embeds: [embedContract],
        components: [row]
      });
      await message.reply(`📩 Proposta de contrato enviada no privado do jogador!`);

      const collector = dmMsg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 86400000 });
      collector.on('collect', async i => {
        if (i.user.id !== targetUser.id) {
          return i.reply({ content: '❌ Apenas o jogador convidado pode interagir com este contrato.', ephemeral: true });
        }

        if (!i.customId.endsWith(proposalId)) {
          return i.reply({ content: '⚠️ **Este contrato expirou!** O clube enviou uma proposta mais recente para você.', ephemeral: true });
        }

        await i.deferUpdate().catch(() => {});

        if (i.customId === `decline_${proposalId}`) {
          const embedDeclined = new EmbedBuilder()
            .setColor(0x442604)
            .setAuthor({ name: 'Professional Classic Soccer', iconURL: serverLogoUrl })
            .setDescription(
              `Contrato Recusado. ⛔\n\n` +
              `**Você Recusou o Contrato.** ⛔\n` +
              `Você recusou o contrato de **${teamName}**!`
            )
            .setThumbnail(teamThumbnail)
            .setFooter({ text: 'Prezando Por Uma Comunidade Melhor.', iconURL: serverLogoUrl })
            .setTimestamp();

          collector.stop();
          await dmMsg.edit({ embeds: [embedDeclined], components: [] }).catch(() => {});
          return;
        }

        if (i.customId === `accept_${proposalId}`) {
          if (!db.marketOpen || (teamRole && teamRole.members.size >= db.rosterLimit)) {
            return i.followUp({ content: '❌ A janela fechou ou o elenco está cheio!', ephemeral: true });
          }

          if (teamRole) await targetMember.roles.add(teamRole).catch(() => {});

          const marketChannel = guild.channels.cache.get(db.marketChannelId);
          const timestampSec = Math.floor(Date.now() / 1000);
          const currentServerLogo = guild.iconURL({ dynamic: true, size: 256 }) || TICKET_THUMBNAIL;
          const currentTeamThumb = (teamRole && typeof teamRole.iconURL === 'function' && teamRole.iconURL()) ? teamRole.iconURL({ dynamic: true, size: 256 }) : currentServerLogo;

          const embedLog = new EmbedBuilder()
            .setColor(0xD35400)
            .setAuthor({ name: 'Transaction', iconURL: currentServerLogo })
            .setTitle('Offer Accepted')
            .setDescription(`<@${targetUser.id}> foi **contratado pelo** <@&${coachTeam.roleId}> ${coachTeam.emoji}:`)
            .setThumbnail(currentTeamThumb)
            .addFields(
              { name: 'Player 🥷', value: `<@${targetUser.id}>`, inline: true },
              { name: 'Owner 🕴️', value: `<@${member.id}>`, inline: true },
              { name: 'Team 🛒', value: `<@&${coachTeam.roleId}> ${coachTeam.emoji}:`, inline: true },
              { name: 'Position 🎯', value: `${posicoes}`, inline: true },
              { name: 'Status 📋', value: `${statusCara}`, inline: true },
              { name: 'Informations: 📄', value: `${informacoesAdicionais}`, inline: true },
              { name: 'Date 📆', value: `<t:${timestampSec}:F>`, inline: false }
            )
            .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: currentServerLogo });

          if (marketChannel) await marketChannel.send({ embeds: [embedLog] }).catch(() => {});

          const embedAccepted = new EmbedBuilder()
            .setColor(0x442604)
            .setAuthor({ name: 'Professional Classic Soccer', iconURL: currentServerLogo })
            .setDescription(
              `Contrato Aceito. ✅\n\n` +
              `**Você aceitou o Contrato!** ✅\n` +
              `Parabéns!, você está no **${teamName}**!`
            )
            .setThumbnail(currentTeamThumb)
            .setFooter({ text: 'Prezando Por Uma Comunidade Melhor.', iconURL: currentServerLogo })
            .setTimestamp();

          collector.stop();
          await dmMsg.edit({ embeds: [embedAccepted], components: [] }).catch(() => {});
        }
      });
    } catch (err) {
      return message.reply(`❌ Não foi possível enviar DM para o jogador (verifique se ele permite mensagens diretas).`);
    }
  }

  if (command === 'release') {
    if (!isCoach(member)) return message.reply('❌ Apenas Coaches/Owners.');
    const team = getUserTeam(member);
    if (!team) return message.reply('❌ Você não tem time.');
    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply('❌ Mencione o jogador.');
    const targetMember = await guild.members.fetch(targetUser.id).catch(() => null);
    if (!targetMember || !targetMember.roles.cache.has(team.roleId)) return message.reply('❌ O jogador não é do seu time.');

    if (db.eliminatedChampionsRoles.includes(team.roleId) && !targetMember.roles.cache.has(CUP_TIED_ROLE_ID)) {
      await targetMember.roles.add(CUP_TIED_ROLE_ID).catch(() => {});
    }

    const teamRole = guild.roles.cache.get(team.roleId);
    if (teamRole) await targetMember.roles.remove(teamRole);

    const marketChannel = guild.channels.cache.get(db.marketChannelId);
    const timestampSec = Math.floor(Date.now() / 1000);
    const userAvatar = targetUser.displayAvatarURL({ dynamic: true, size: 256 });

    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setAuthor({ name: 'Transaction', iconURL: serverLogoUrl })
      .setTitle('Player Released')
      .setDescription(`<@${targetUser.id}> foi **demitido pelo** <@&${team.roleId}> ${team.emoji}:`)
      .setThumbnail(userAvatar)
      .addFields(
        { name: 'Player 🥷', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Owner 🕴️', value: `<@${member.id}>`, inline: true },
        { name: 'Team 🛒', value: `<@&${team.roleId}> ${team.emoji}:`, inline: true },
        { name: 'Date 📆', value: `<t:${timestampSec}:F>`, inline: false }
      )
      .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverLogoUrl });

    if (marketChannel) await marketChannel.send({ embeds: [embed] });
    return message.reply(`✅ Jogador dispensado.`);
  }

  if (command === 'demand') {
    const team = getUserTeam(member);
    if (!team) return message.reply('❌ Você não tem time.');

    if (db.eliminatedChampionsRoles.includes(team.roleId) && !member.roles.cache.has(CUP_TIED_ROLE_ID)) {
      await member.roles.add(CUP_TIED_ROLE_ID).catch(() => {});
    }

    const teamRole = guild.roles.cache.get(team.roleId);
    if (teamRole) await member.roles.remove(teamRole);

    const marketChannel = guild.channels.cache.get(db.marketChannelId);
    const timestampSec = Math.floor(Date.now() / 1000);
    const userAvatar = message.author.displayAvatarURL({ dynamic: true, size: 256 });

    const embed = new EmbedBuilder()
      .setColor(0x00A8FF)
      .setAuthor({ name: 'Transaction', iconURL: serverLogoUrl })
      .setTitle('Player Demanded')
      .setDescription(`<@${member.id}> se **auto-demitiu de** <@&${team.roleId}> ${team.emoji}:`)
      .setThumbnail(userAvatar)
      .addFields(
        { name: 'Player 🥷', value: `<@${member.id}>`, inline: true },
        { name: 'Team 🛒', value: `<@&${team.roleId}> ${team.emoji}:`, inline: true },
        { name: 'Date 📆', value: `<t:${timestampSec}:F>`, inline: false }
      )
      .setFooter({ text: 'Prezando por uma comunidade melhor.', iconURL: serverLogoUrl });

    if (marketChannel) await marketChannel.send({ embeds: [embed] });
    return message.reply(`✅ Você saiu do time.`);
  }

  if (command === 'roster') {
    const targetRole = message.mentions.roles.first();
    if (!targetRole) return message.reply('❌ Mencione o cargo do time.');
    await guild.members.fetch();
    const members = targetRole.members.map(m => `• <@${m.id}>`).join('\n') || '*Nenhum jogador.*';
    const embed = new EmbedBuilder().setColor(0x442604).setTitle(`📋 Elenco - ${targetRole.name}`).setDescription(members);
    return message.reply({ embeds: [embed] });
  }

  if (command === 'teams' || command === 'times') {
    if (db.teams.length === 0) return message.reply('📋 Nenhum time.');
    const lista = db.teams.map((t, index) => `${index + 1}. ${t.emoji} <@&${t.roleId}>`).join('\n');
    const embed = new EmbedBuilder().setColor(0x442604).setTitle('🏆 Times').setDescription(lista);
    return message.reply({ embeds: [embed] });
  }
});

const token = process.env.TOKEN ? process.env.TOKEN.trim() : null;

if (!token) {
  console.error('[ERRO CRÍTICO]: A variável de ambiente TOKEN não foi encontrada!');
} else {
  console.log('[Discord] A aguardar estabilização do servidor para iniciar sessão...');
  setTimeout(() => {
    client.login(token).catch(err => {
      console.error('[ERRO DISCORD LOGIN]: Falha ao ligar ao Discord!', err);
    });
  }, 3000);
}
