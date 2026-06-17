import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  FlatList,
  TouchableOpacity,
  ScrollView,
  DevSettings,
} from 'react-native';
import {
  getHistory,
  clearHistory,
  subscribe,
  type NetworkEntry,
} from './NetworkLogger';

function statusColor(entry: NetworkEntry): string {
  if (entry.error) return '#EF4444';
  if (entry.status === null) return '#9CA3AF';
  if (entry.status >= 200 && entry.status < 300) return '#10B981';
  if (entry.status >= 400) return '#EF4444';
  return '#F59E0B';
}

function EntryDetail({
  entry,
  onClose,
}: {
  entry: NetworkEntry;
  onClose: () => void;
}) {
  return (
    <View style={dt.detailRoot}>
      <View style={dt.detailHeader}>
        <Text style={dt.detailMethod}>{entry.method}</Text>
        <Text style={dt.detailStatus} numberOfLines={1}>
          {entry.status !== null ? entry.status : entry.error ? 'ERR' : '…'}
        </Text>
        <TouchableOpacity
          onPress={onClose}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={dt.closeBtn}>✕</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={dt.detailScroll}>
        <Text style={dt.detailUrl}>{entry.url}</Text>
        <Text style={dt.sectionLabel}>Duration</Text>
        <Text style={dt.mono}>
          {entry.duration !== null ? `${entry.duration}ms` : 'pending'}
        </Text>
        {!!entry.requestBody && (
          <>
            <Text style={dt.sectionLabel}>Request Body</Text>
            <Text style={dt.mono}>{entry.requestBody}</Text>
          </>
        )}
        <Text style={dt.sectionLabel}>Response Body</Text>
        <Text style={dt.mono}>
          {entry.responseBody || entry.error || '(empty)'}
        </Text>
      </ScrollView>
    </View>
  );
}

export default function NetworkDevtools() {
  const [visible, setVisible] = useState(false);
  const [entries, setEntries] = useState<NetworkEntry[]>(getHistory());
  const [selected, setSelected] = useState<NetworkEntry | null>(null);
  const registered = useRef(false);

  useEffect(() => {
    const unsub = subscribe(() => setEntries(getHistory()));
    if (!registered.current) {
      registered.current = true;
      try {
        DevSettings.addMenuItem('🌐 Network Log', () => setVisible(true));
      } catch {
        /* DevSettings only available in debug builds */
      }
    }
    return unsub;
  }, []);

  const open = useCallback(() => {
    setEntries(getHistory());
    setVisible(true);
  }, []);

  if (!__DEV__) return null;

  return (
    <>
      {/* Floating trigger button */}
      {/* <TouchableOpacity style={dt.fab} onPress={open} activeOpacity={0.8}>
        <Text style={dt.fabText}>🌐</Text>
      </TouchableOpacity> */}

      <Modal
        visible={visible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setVisible(false)}
      >
        <View style={dt.root}>
          <View style={dt.header}>
            <Text style={dt.title}>Network Log</Text>
            <View style={dt.headerActions}>
              <TouchableOpacity
                onPress={() => {
                  clearHistory();
                  setSelected(null);
                }}
                style={dt.clearBtn}
              >
                <Text style={dt.clearBtnText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setVisible(false);
                  setSelected(null);
                }}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={dt.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>

          {selected ? (
            <EntryDetail entry={selected} onClose={() => setSelected(null)} />
          ) : (
            <FlatList
              data={entries}
              keyExtractor={e => e.id}
              ListEmptyComponent={
                <Text style={dt.empty}>No requests captured yet.</Text>
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={dt.row}
                  onPress={() => setSelected(item)}
                  activeOpacity={0.75}
                >
                  <View
                    style={[
                      dt.methodBadge,
                      { backgroundColor: statusColor(item) },
                    ]}
                  >
                    <Text style={dt.methodText}>{item.method.slice(0, 4)}</Text>
                  </View>
                  <View style={dt.rowMid}>
                    <Text style={dt.rowUrl} numberOfLines={1}>
                      {item.url}
                    </Text>
                    <Text style={dt.rowMeta}>
                      {item.status !== null
                        ? item.status
                        : item.error
                        ? 'ERR'
                        : '…'}
                      {item.duration !== null ? `  ·  ${item.duration}ms` : ''}
                    </Text>
                  </View>
                  <Text style={dt.rowChevron}>›</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </Modal>
    </>
  );
}

const dt = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 96,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30,30,46,0.88)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 12,
  },
  fabText: { fontSize: 20 },

  root: { flex: 1, backgroundColor: '#0F0F1A' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  title: { fontSize: 18, fontWeight: '800', color: '#E2E8F0' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  clearBtn: {
    backgroundColor: '#2D2D44',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  clearBtnText: { fontSize: 13, fontWeight: '700', color: '#9CA3AF' },
  closeBtn: { fontSize: 18, color: '#9CA3AF', fontWeight: '700' },
  empty: { color: '#6B7280', textAlign: 'center', marginTop: 60, fontSize: 14 },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E2E',
  },
  methodBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodText: { fontSize: 10, fontWeight: '800', color: '#fff' },
  rowMid: { flex: 1 },
  rowUrl: {
    fontSize: 13,
    color: '#E2E8F0',
    fontWeight: '500',
    marginBottom: 3,
  },
  rowMeta: { fontSize: 11, color: '#6B7280' },
  rowChevron: { fontSize: 20, color: '#4B5563' },

  detailRoot: { flex: 1 },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  detailMethod: {
    fontSize: 13,
    fontWeight: '800',
    color: '#A9B1D6',
    backgroundColor: '#2D2D44',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  detailStatus: { flex: 1, fontSize: 13, color: '#9CA3AF' },
  detailScroll: { flex: 1, padding: 16 },
  detailUrl: {
    fontSize: 14,
    color: '#C0CAF5',
    marginBottom: 16,
    lineHeight: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 6,
    marginTop: 14,
  },
  mono: {
    fontFamily: 'Courier New',
    fontSize: 12,
    color: '#A9B1D6',
    lineHeight: 18,
  },
});
