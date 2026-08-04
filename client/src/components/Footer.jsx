function Footer() {
  return (
    <footer style={styles.footer}>
      Built with Claude as part of the AB Talks 60-Day Claude AI Challenge.
    </footer>
  )
}

const styles = {
  footer: {
    textAlign: 'center',
    padding: '1.2rem 1rem',
    color: '#6B7280',
    fontSize: '0.8rem',
    fontFamily: 'sans-serif',
  },
}

export default Footer