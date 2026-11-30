import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { PlayerStatsResponse } from '@wordshift/shared-types';
import { mobileApiFetch } from '../lib/api';
import { sketchColors, sketchStyles } from '../lib/theme';

export default function ProfileScreen() {
  const [stats, setStats] = useState<PlayerStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameDraft, setNameDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    mobileApiFetch<PlayerStatsResponse>('/api/player/stats').then((res) => {
      if (res.ok) {
        setStats(res.data);
        setNameDraft(res.data.profile.username);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={sketchColors.accent} />
      </View>
    );
  }

  if (!stats) {
    return (
      <View style={styles.center}>
        <Text style={styles.sub}>Create or join a room first to view your profile.</Text>
      </View>
    );
  }

  const { profile } = stats;
  return (
    <View style={styles.container}>
      <View style={[sketchStyles.card, styles.card]}>
        <Text style={styles.title}>{profile.username}</Text>

        <View style={styles.renameRow}>
          <TextInput
            style={styles.input}
            value={nameDraft}
            onChangeText={setNameDraft}
            maxLength={20}
            placeholder="New name"
            placeholderTextColor={sketchColors.textMuted}
          />
          <Pressable
            style={[sketchStyles.button, styles.saveBtn]}
            disabled={saving}
            onPress={async () => {
              setMsg(null);
              setSaving(true);
              const res = await mobileApiFetch<{ profile: PlayerStatsResponse['profile'] }>(
                '/api/player/profile',
                {
                  method: 'PATCH',
                  body: JSON.stringify({ username: nameDraft }),
                }
              );
              setSaving(false);
              if (!res.ok) {
                setMsg(res.error.message);
                return;
              }
              setStats({ ...stats, profile: res.data.profile });
              setMsg('Name updated!');
            }}
          >
            <Text style={styles.saveText}>{saving ? '...' : 'Rename'}</Text>
          </Pressable>
        </View>
        {msg ? <Text style={styles.sub}>{msg}</Text> : null}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{profile.wins}</Text>
            <Text style={styles.statLbl}>Wins</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{profile.losses}</Text>
            <Text style={styles.statLbl}>Losses</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{profile.draws}</Text>
            <Text style={styles.statLbl}>Draws</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: sketchColors.bgPrimary },
  container: { flex: 1, padding: 20, backgroundColor: sketchColors.bgPrimary },
  card: { padding: 20, gap: 14 },
  title: { fontSize: 24, fontWeight: '900', color: sketchColors.textPrimary },
  sub: { fontSize: 13, color: sketchColors.textSecondary },
  renameRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: sketchColors.bgPrimary,
    borderColor: sketchColors.border,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: sketchColors.textPrimary,
    fontWeight: '700',
  },
  saveBtn: { backgroundColor: sketchColors.accent, paddingHorizontal: 14, justifyContent: 'center' },
  saveText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: sketchColors.bgPrimary,
    borderColor: sketchColors.border,
    borderWidth: 2,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  statVal: { fontSize: 22, fontWeight: '900', color: sketchColors.textPrimary },
  statLbl: { fontSize: 11, fontWeight: '700', color: sketchColors.textMuted, textTransform: 'uppercase' },
});
