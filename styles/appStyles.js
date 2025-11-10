// styles/appStyles.js
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: { 
    flex: 1, 
    backgroundColor: '#f5f7fa' 
  },
  container: { 
    flex: 1, 
    padding: 12 
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginVertical: 15, 
    color: '#1a4d2e',
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2
  },
  
  // Секции
  section: { 
    backgroundColor: 'white', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.08, 
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 }
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 12, 
    color: '#2c3e50' 
  },

  // Визуализация поля
  fieldContainer: { 
    alignItems: 'center', 
    marginVertical: 8 
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#34495e'
  },
  svg: { 
    backgroundColor: '#e8f5e9', 
    borderRadius: 12, 
    borderWidth: 2, 
    borderColor: '#81c784',
    elevation: 2
  },
  emptyField: { 
    height: 220, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fafafa', 
    borderRadius: 12, 
    borderWidth: 2, 
    borderColor: '#e0e0e0', 
    borderStyle: 'dashed', 
    marginVertical: 10 
  },
  emptyText: { 
    fontSize: 18, 
    color: '#757575', 
    fontWeight: '600',
    marginBottom: 5
  },
  emptySubtext: {
    fontSize: 13,
    color: '#9e9e9e',
    textAlign: 'center',
    paddingHorizontal: 20
  },

  // Статистика
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  statItem: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50'
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 5
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 5
  },

  // Панель управления
  statusBadge: {
    backgroundColor: '#e3f2fd',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3'
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976d2',
    textAlign: 'center'
  },
  mainControlContainer: {
    marginBottom: 15
  },
  controlLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '500'
  },
  manualControls: { 
    alignItems: 'center',
    marginTop: 5
  },
  arrowButton: { 
    backgroundColor: '#eceff1', 
    padding: 14, 
    borderRadius: 50, 
    margin: 4,
    minWidth: 55,
    minHeight: 55,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 }
  },
  arrowText: { 
    fontSize: 22 
  },

  // Настройка поля
  buttonGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between',
    marginBottom: 10
  },
  gridButton: { 
    width: '48%', 
    marginBottom: 8 
  },
  fullWidthButton: { 
    width: '100%', 
    marginTop: 6 
  },
  coordsContainer: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 6,
    marginVertical: 8
  },
  pointInfo: { 
    fontSize: 12, 
    color: '#495057',
    marginVertical: 2,
    fontFamily: 'monospace'
  },

  // Лог событий
  logContainer: {
    maxHeight: 180,
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 8
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0'
  },
  logIcon: {
    fontSize: 16,
    marginRight: 8
  },
  logContent: {
    flex: 1
  },
  logMessage: {
    fontSize: 13,
    color: '#333',
    marginBottom: 2
  },
  logTime: {
    fontSize: 11,
    color: '#999'
  },

  // Статус бар
  statusBar: { 
    padding: 14, 
    backgroundColor: '#263238', 
    borderTopWidth: 3, 
    borderTopColor: '#4caf50' 
  },
  statusText: { 
    color: 'white', 
    textAlign: 'center', 
    fontSize: 14,
    fontWeight: '500'
  },

  // Модальное окно
  modalContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.6)' 
  },
  modalView: { 
    width: '88%', 
    backgroundColor: 'white', 
    borderRadius: 16, 
    padding: 24, 
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 }
  },
  modalTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center',
    color: '#2c3e50'
  },
  inputGroup: { 
    marginBottom: 18 
  },
  inputLabel: { 
    fontSize: 15, 
    color: '#495057',
    marginBottom: 6,
    fontWeight: '500'
  },
  input: { 
    borderWidth: 1.5, 
    borderColor: '#ced4da', 
    borderRadius: 8, 
    paddingHorizontal: 14, 
    paddingVertical: 11, 
    fontSize: 16,
    backgroundColor: '#f8f9fa'
  },
  speedOption: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#dee2e6',
    marginVertical: 4,
    backgroundColor: '#fff'
  },
  speedOptionSelected: {
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e9'
  },
  speedOptionText: {
    fontSize: 14,
    color: '#495057',
    textAlign: 'center'
  },
  speedOptionTextSelected: {
    fontWeight: 'bold',
    color: '#2e7d32'
  },
  modalButtonContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 20 
  },
  modalButton: { 
    width: '48%' 
  }
});